let cart = [];

function addToCart(button) {
  const productDiv = button.parentElement;
  const name = productDiv.dataset.name;
  const price = parseFloat(productDiv.dataset.price);

  cart.push({ name, price });
  updateCart();
}

function updateCart() {
  const cartList = document.getElementById('cart');
  const totalSpan = document.getElementById('total');

  cartList.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - $${item.price}`;
    cartList.appendChild(li);
    total += item.price;
  });

  totalSpan.textContent = total.toFixed(2);
}

function checkout(event) {
  event.preventDefault();
  const username = document.getElementById('username').value;
  const email = document.getElementById('email').value;

  if(cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  // Send data to your backend server (you need to create this)
  fetch("https://your-backend.com/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: username,
      email: email,
      cart: cart
    })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    cart = [];
    updateCart();
  })
  .catch(err => {
    alert("Error: " + err);
  });
}
