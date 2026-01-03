// 🔐 Simple hash (demo purpose only)
function hash(pass) {
  return btoa(pass);
}

// 👁️ Toggle password visibility
function togglePass(id) {
  const field = document.getElementById(id);
  field.type = field.type === "password" ? "text" : "password";
}

// ✅ Password validation
function validPassword(pass) {
  return pass.length >= 6 && /\d/.test(pass);
}

// ELEMENT REFERENCES
const loginUser = document.getElementById("loginUser");
const loginPass = document.getElementById("loginPass");
const loginMsg = document.getElementById("loginMsg");
const rememberMe = document.querySelector(".remember input[type='checkbox']");
const loginButton = document.querySelector(".card button");

// Add click listener for login button
loginButton.addEventListener("click", login);

// SIGNUP FUNCTION (for signup.html)
function signup() {
  const signupUser = document.getElementById("signupUser");
  const signupPass = document.getElementById("signupPass");
  const signupMsg = document.getElementById("signupMsg");

  const user = signupUser.value.trim();
  const pass = signupPass.value.trim();

  if (!user || !pass) {
    signupMsg.innerText = "All fields are required";
    signupMsg.style.color = "red";
    return;
  }

  if (!validPassword(pass)) {
    signupMsg.innerText = "Weak password. Must be 6+ chars and include a number.";
    signupMsg.style.color = "red";
    return;
  }

  if (localStorage.getItem(user)) {
    signupMsg.innerText = "User already exists";
    signupMsg.style.color = "red";
    return;
  }

  localStorage.setItem(user, hash(pass));
  signupMsg.innerText = "Account created! Go to login.";
  signupMsg.style.color = "green";

  signupUser.value = "";
  signupPass.value = "";
}

// LOGIN FUNCTION
function login() {
  const user = loginUser.value.trim();
  const pass = loginPass.value.trim();
  const storedPass = localStorage.getItem(user);
  let attempts = parseInt(localStorage.getItem(user + "_tries")) || 0;

  if (!user || !pass) {
    loginMsg.innerText = "All fields are required";
    loginMsg.style.color = "red";
    return;
  }

  if (attempts >= 3) {
    loginMsg.innerText = "Account locked. Refresh to retry.";
    loginMsg.style.color = "red";
    return;
  }

  if (storedPass && storedPass === hash(pass)) {
    localStorage.setItem("loggedIn", user);
    localStorage.removeItem(user + "_tries");

    if (rememberMe.checked) {
      localStorage.setItem("rememberUser", user);
    } else {
      localStorage.removeItem("rememberUser");
    }

    // Redirect to main page
    window.location.href = "main.html";
  } else {
    attempts++;
    localStorage.setItem(user + "_tries", attempts);
    loginMsg.innerText = `Wrong credentials (${attempts}/3)`;
    loginMsg.style.color = "red";
  }
}

// LOGOUT FUNCTION (call from main.html)
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}

// 💾 Remember Me on page load
window.onload = () => {
  const remembered = localStorage.getItem("rememberUser");
  if (remembered && location.pathname.includes("login.html")) {
    loginUser.value = remembered;
    rememberMe.checked = true;
  }
};
