document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  if (!loginForm) return;

  const loginEmailInput = document.getElementById("loginEmail");
  const loginPasswordInput = document.getElementById("loginPassword");

  const loginEmailError = document.getElementById("loginEmailError");
  const loginPasswordError = document.getElementById("loginPasswordError");

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    loginEmailError.textContent = "";
    loginPasswordError.textContent = "";

    let hasError = false;

    if (
      !loginEmailInput.value.includes("@") ||
      !loginEmailInput.value.includes(".")
    ) {
      loginEmailError.textContent = "email must contain @ and .";
      hasError = true;
    }

    if (loginPasswordInput.value.trim() === "") {
      loginPasswordError.textContent = "password cannot be empty";
      hasError = true;
    }

    if (!hasError) {
      window.location.href = "products.html";
    }
  });
});