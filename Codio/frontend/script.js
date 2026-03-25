const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;
  clearErrors();


  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    isValid = false;
  } else if (nameInput.value.trim().length < 3) {
    showError(nameInput, "Name must be at least 3 characters");
    isValid = false;
  }


  if (emailInput.value.trim() === "") {
    showError(emailInput, "Email is required");
    isValid = false;
  } else if (!isValidEmail(emailInput.value)) {
    showError(emailInput, "Email is not valid");
    isValid = false;
  }


  if (passwordInput.value.trim() === "") {
    showError(passwordInput, "Password is required");
    isValid = false;
  } else if (passwordInput.value.length < 6) {
    showError(passwordInput, "Password must be at least 6 characters");
    isValid = false;
  }

  if (isValid) {
    showSuccess();
    
    window.location.href = "index.html";
    form.reset();
  }
});
