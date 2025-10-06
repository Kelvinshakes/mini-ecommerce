// js/cart.js

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add product to cart
function addToCart(id) {
  let products = [
    { id: 1, name: "Headphones", price: 2500, image: "images/headphones.jpg" },
    { id: 2, name: "Smart Watch", price: 4500, image: "images/watch.jpg" },
    { id: 3, name: "Running Shoes", price: 3500, image: "images/shoes.jpg" },
  ];

  let product = products.find((p) => p.id === id);
  if (!product) return;

  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
}

// Display cart items
function displayCart() {
  let container = document.getElementById("cart-items");
  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    document.getElementById("total").innerText = "Total: Ksh 0";
    return;
  }

  cart.forEach((item, index) => {
    container.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>Ksh ${item.price}</p>
        <button class="btn" onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  let total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById("total").innerText = `Total: Ksh ${total}`;
}

// Remove item from cart
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}
