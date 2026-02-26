// ====== ANIMATION ======
const container = document.querySelector('.container');
document.getElementById('signUp').addEventListener('click', () => {
  container.classList.add('right-panel-active');
});

document.getElementById('signIn').addEventListener('click', () => {
  container.classList.remove('right-panel-active');
});


// ====== REGISTER ======
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let name = document.getElementById("registerName").value;
  let email = document.getElementById("registerEmail").value;
  let password = document.getElementById("registerPassword").value;
  let error = document.getElementById("registerError");

  if (password.length < 4) {
    error.textContent = "Şifrə minimum 4 simvol olmalıdır";
    return;
  }

  let user = {
    name,
    email,
    password,
  };

  localStorage.setItem("user", JSON.stringify(user));

  error.textContent = "Qeydiyyat uğurludur!";
  error.style.color = "green";

  setTimeout(() => {
    container.classList.remove("right-panel-active");
  }, 800);
});


// ====== LOGIN ======
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;
  let error = document.getElementById("loginError");

  let user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    error.textContent = "İstifadəçi tapılmadı!";
    return;
  }

  if (email === user.email && password === user.password) {
    error.style.color = "green";
    error.textContent = "Giriş uğurludur!";
    setTimeout(() => {
      window.location.href = "home.html";
    }, 700);
  } else {
    error.textContent = "Email və ya şifrə yanlışdır!";
  }
});
