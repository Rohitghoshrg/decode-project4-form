// Get the form and all input fields
const form = document.getElementById("signupForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const formView = document.getElementById("formView");
const successView = document.getElementById("successView");
const strengthText = document.getElementById("strengthText");
const strengthBars = document.querySelectorAll(".strength-bars span");

// Show an error message below an input
function showError(input, message) {
    const error = document.getElementById(input.id + "Error");
    error.textContent = message;
    input.classList.remove("valid");
    // Restart the shake animation
    input.classList.remove("invalid");
    void input.offsetWidth;
    input.classList.add("invalid");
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

// Password strength: length, cases, number, symbol
function updateStrength() {
    const value = password.value;
    let score = 0;
    if (value.length >= 8) score++;
    if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    const labels = ["Use 8+ characters", "Weak password", "Fair password", "Good password", "Strong password"];
    strengthBars.forEach(function (bar, index) {
        bar.className = index < score ? "on-" + score : "";
    });
    strengthText.textContent = value === "" ? labels[0] : labels[score];
}

// Show / hide password buttons
document.querySelectorAll(".eye").forEach(function (button) {
    button.addEventListener("click", function () {
        const input = document.getElementById(button.dataset.target);
        const showing = input.type === "text";
        input.type = showing ? "password" : "text";
        button.classList.toggle("on", !showing);
        button.setAttribute("aria-label", showing ? "Show password" : "Hide password");
        input.focus();
    });
});

// Check each field while the user is typing
fullName.addEventListener("input", checkFullName);
email.addEventListener("input", checkEmail);
password.addEventListener("input", function () {
    updateStrength();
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
        formView.hidden = true;
        successView.hidden = false;
    }
});

// Back to the form from the success screen
document.getElementById("againBtn").addEventListener("click", function () {
    form.reset();
    document.querySelectorAll("input").forEach(function (input) {
        input.classList.remove("valid", "invalid");
        if (input.id === "password" || input.id === "confirmPassword") {
            input.type = "password";
        }
    });
    document.querySelectorAll(".eye").forEach(function (button) {
        button.classList.remove("on");
    });
    updateStrength();
    successView.hidden = true;
    formView.hidden = false;
});
