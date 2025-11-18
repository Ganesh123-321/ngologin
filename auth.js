const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

const API_URL = "http://localhost:5000/api/auth"; // backend URL

// -------- Register --------
registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  const res = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  alert(data.message);
});

// -------- Login --------
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  alert(data.message);
  if(data.token){
      localStorage.setItem("token", data.token); // Save JWT token
  }
});
