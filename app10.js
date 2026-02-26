// animasiya üçün container seçirik
const container = document.querySelector(".container");

// Əgər səhifə REGISTER-dirsə
if (document.body.classList.contains("register-page")) {
    container.classList.add("right-panel-active");
}

// Əgər səhifə LOGIN-dirsə
if (document.body.classList.contains("login-page")) {
    container.classList.remove("right-panel-active");
}
