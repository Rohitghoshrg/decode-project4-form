// Get the form and all input fields
const form = document.getElementById("signupForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const successMessage = document.getElementById("successMessage");

// Show an error message below an input
function showError(input, message) {
    const error = document.getElementById(input.id + "Error");
    error.textContent = message;
    input.classList.add("invalid");
    input.classList.remove("valid");
}

// Clear the error and mark the input as valid
function showSuccess(input) {
    const error = document.getElementById(input.id + "Error");
    error.textContent = "";
    input.classList.add("valid");
    input.classList.remove("invalid");
}

function checkFullName() {
    if (fullName.value.trim().length < 3) {
        showError(fullName, "Please enter your full name.");
        return false;
    }
    showSuccess(fullName);
    return true;
}

function checkEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
        showError(email, "Please enter a valid email address.");
        return false;
    }
    showSuccess(email);
    return true;
}

function checkPassword() {
    if (password.value.length < 8) {
        showError(password, "Password must be at least 8 characters.");
        return false;
    }
    showSuccess(password);
    return true;
}

function checkConfirmPassword() {
    if (confirmPassword.value === "") {
        showError(confirmPassword, "Please confirm your password.");
        return false;
    }
    if (confirmPassword.value !== password.value) {
        showError(confirmPassword, "Passwords do not match.");
        return false;
    }
    showSuccess(confirmPassword);
    return true;
}

// Check each field while the user is typing
fullName.addEventListener("input", checkFullName);
email.addEventListener("input", checkEmail);
password.addEventListener("input", function () {
    checkPassword();
    if (confirmPassword.value !== "") {
        checkConfirmPassword();
    }
});
confirmPassword.addEventListener("input", checkConfirmPassword);

// Stop the form from refreshing the page and validate everything
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const isNameValid = checkFullName();
    const isEmailValid = checkEmail();
    const isPasswordValid = checkPassword();
    const isConfirmValid = checkConfirmPassword();

    if (isNameValid && isEmailValid && isPasswordValid && isConfirmValid) {
        successMessage.textContent = "Account created successfully!";
        successMessage.classList.add("show");
        form.reset();

        // Remove the green borders after resetting the form
        document.querySelectorAll("input").forEach(function (input) {
            input.classList.remove("valid", "invalid");
        });
    } else {
        successMessage.textContent = "";
        successMessage.classList.remove("show");
    }
});
