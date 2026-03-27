const registerContainer = document.querySelector(".login-container");
const registerForm = document.getElementById("register-form");
const fullNameInput = document.getElementById("full-name");
const companyNameInput = document.getElementById("company-name");
const emailInput = document.getElementById("register-email");
const passwordInput = document.getElementById("register-password");
const confirmPasswordInput = document.getElementById("confirm-password");
const agreeTermsInput = document.getElementById("agree-terms");
const messageBox = document.getElementById("message-box");
const socialButtons = document.querySelectorAll(".social-btn");
const primaryButton = document.querySelector(".primary-btn");

window.addEventListener("load", () => {
  requestAnimationFrame(() => {
    registerContainer.classList.add("visible");
  });
});

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fullName = fullNameInput.value.trim();
  const companyName = companyNameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const confirmPassword = confirmPasswordInput.value.trim();

  if (!fullName || !companyName || !email || !password || !confirmPassword) {
    showMessage("Please complete all registration fields.", "error");
    return;
  }

  if (!isValidEmail(email)) {
    showMessage("Please enter a valid business email address.", "error");
    return;
  }

  if (password.length < 8) {
    showMessage("Password must be at least 8 characters long.", "error");
    return;
  }

  if (password !== confirmPassword) {
    showMessage("Passwords do not match. Please try again.", "error");
    return;
  }

  if (!agreeTermsInput.checked) {
    showMessage("You must agree to the terms and privacy policy.", "error");
    return;
  }

  setLoadingState(true, "Creating account...");

  setTimeout(() => {
    setLoadingState(false, "Create client account");
    showMessage(`Account created successfully for ${fullName}. Your workspace is ready.`, "success");
    registerForm.reset();
  }, 1500);
});

socialButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const provider = button.dataset.provider || "Social provider";

    setLoadingState(true, `Connecting with ${provider}...`);

    setTimeout(() => {
      setLoadingState(false, "Create client account");
      showMessage(`${provider} registration is ready to be connected to your backend service.`, "info");
    }, 1000);
  });
});

function showMessage(text, type) {
  messageBox.textContent = text;
  messageBox.className = `message show ${type}`;
}

function setLoadingState(isLoading, buttonLabel) {
  primaryButton.disabled = isLoading;
  socialButtons.forEach((button) => {
    button.disabled = isLoading;
  });

  primaryButton.textContent = buttonLabel;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
