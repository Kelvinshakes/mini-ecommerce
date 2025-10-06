// js/auth.js

// ------------------ Register ------------------
function registerUser(event) {
  event.preventDefault();

  let username = document.getElementById("reg-username").value.trim();
  let password = document.getElementById("reg-password").value.trim();

  if (username === "" || password === "") {
    alert("Please fill in all fields!");
    return;
  }

  // Save user data in localStorage (simulated database)
  localStorage.setItem("user", JSON.stringify({ username, password }));
  alert("✅ Registration successful! You can now login.");
  window.location.href = "login.html";
}

// ------------------ Login ------------------
function loginUser(event) {
  event.preventDefault();

  let username = document.getElementById("login-username").value.trim();
  let password = document.getElementById("login-password").value.trim();

  let storedUser = JSON.parse(localStorage.getItem("user"));

  if (!storedUser) {
    alert("No user found! Please register first.");
    return;
  }

  if (username === storedUser.username && password === storedUser.password) {
    localStorage.setItem("isLoggedIn", "true");
    alert("✅ Login successful!");
    window.location.href = "shop.html";
  } else {
    alert("❌ Invalid username or password!");
  }
}

// ------------------ Logout ------------------
function logoutUser() {
  localStorage.removeItem("isLoggedIn");
  alert("You have been logged out!");
  window.location.href = "index.html";
}
