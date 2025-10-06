// js/script.js

let products = [
  { id: 1, name: "Headphones", price: 2500, image: "images/headphones.jpg" },
  { id: 2, name: "Smart Watch", price: 4500, image: "images/watch.jpg" },
  { id: 3, name: "Running Shoes", price: 3500, image: "images/shoes.jpg" },
];

// Check if logged in before allowing access to shop
window.onload = function () {
  if (localStorage.getItem("isLoggedIn") !== "true") {
    alert("Please log in first!");
    window.location.href = "login.html";
  } else {
    displayProducts();
  }
};

// Display products in the shop
function displayProducts() {
  let container = document.getElementById("product-list");
  container.innerHTML = "";

  products.forEach((product) => {
    container.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>Ksh ${product.price}</p>
        <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
  });
}
