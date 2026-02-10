const form = document.getElementById("registerForm");
const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

const modal = document.getElementById("successModal");
const closeModalButton = document.getElementById("closeModal");

// console.log(form);
// console.log(firstNameInput);
// console.log(lastNameInput);
// console.log(emailInput);
// console.log(passwordInput);
// console.log(firstNameError);
// console.log(lastNameError);
// console.log(emailError);
// console.log(passwordError);
// console.log(modal);
// console.log(closeModalButton);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  firstNameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  confirmPasswordError.textContent = "";

  let hasError = false;

  console.log(event);

  if (firstNameInput.value.length < 3) {
    firstNameError.textContent = "First name must be at least 3 characters";
    hasError = true;
  }

  if (!emailInput.value.includes("@") || !emailInput.value.includes(".")) {
    emailError.textContent = "email must contain @ and .";
    hasError = true;
  }

  if (passwordInput.value.length < 8) {
    passwordError.textContent = "Password must be at least 8 characters";
    hasError = true;
  } else if (!/[A-Z]/.test(passwordInput.value)) {
    passwordError.textContent =
      "Password must contain at least 1 uppercase letter";
    hasError = true;
  } else if (!/[0-9]/.test(passwordInput.value)) {
    passwordError.textContent = "Password must contain at least 1 number";
    hasError = true;
  } else if (!/[!@#$%^&*]/.test(passwordInput.value)) {
    passwordError.textContent =
      "Password must contain at least 1 special character (!@#$%^&*)";
    hasError = true;
  }
  if (passwordInput.value !== confirmPasswordInput.value) {
    confirmPasswordError.textContent = "Passwords do not match";
    hasError = true;
  }

  if (hasError) {
    console.error("The form is not valid.");
    return;
  }

  modal.style.display = "block";
  setTimeout(() => {
    window.location.href = "index.html";
  }, 2000);
});

