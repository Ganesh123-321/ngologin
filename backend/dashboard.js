const BASE_URL = "http://localhost:5000";
const welcomeMsg = document.getElementById("welcome-msg");
const logoutBtn = document.getElementById("logout-btn");

const token = localStorage.getItem("token");

if (!token) {
  // Token नसेल तर login page वर redirect
  window.location.href = "login.html";
} else {
  fetch(`${BASE_URL}/api/dashboard`, {
    method: "GET",
    headers: { "Authorization": `Bearer ${token}` }
  })
  .then(res => res.json())
  .then(data => {
    if (data.message.includes("Unauthorized")) {
      window.location.href = "login.html";
    } else {
      welcomeMsg.textContent = data.message;
    }
  })
  .catch(() => window.location.href = "login.html");
}

// Logout function
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("token");
  window.location.href = "login.html";
});
