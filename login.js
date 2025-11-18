const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const messageEl = document.getElementById("message");

// Toggle forms
const showLoginBtn = document.getElementById("showLogin");
const showRegisterBtn = document.getElementById("showRegister");

showLoginBtn.addEventListener("click", () => {
    loginForm.style.display = "flex";
    registerForm.style.display = "none";
    showLoginBtn.classList.add("active");
    showRegisterBtn.classList.remove("active");
});

showRegisterBtn.addEventListener("click", () => {
    registerForm.style.display = "flex";
    loginForm.style.display = "none";
    showRegisterBtn.classList.add("active");
    showLoginBtn.classList.remove("active");
});

// Backend URL
const BASE_URL = "http://localhost:5000";

// -------- Register --------
registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    try {
        const res = await fetch(`${BASE_URL}/api/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        messageEl.style.color = res.ok ? "green" : "red";
        messageEl.textContent = data.message;
    } catch (err) {
        messageEl.style.color = "red";
        messageEl.textContent = "Server Error!";
    }
});

// -------- Login --------
loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("logEmail").value;
    const password = document.getElementById("logPassword").value;

    try {
        const res = await fetch(`${BASE_URL}/api/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        messageEl.style.color = res.ok ? "green" : "red";
        messageEl.textContent = data.message;

        if (res.ok && data.token) {
            localStorage.setItem("token", data.token);
        }
    } catch (err) {
        messageEl.style.color = "red";
        messageEl.textContent = "Server Error!";
    }
});
