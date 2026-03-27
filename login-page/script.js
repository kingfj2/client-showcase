const loginContainer = document.querySelector(".login-container");
const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const messageBox = document.getElementById("message-box");
const socialButtons = document.querySelectorAll(".social-btn");
const primaryButton = document.querySelector(".primary-btn");

window.addEventListener("load", () => {
  requestAnimationFrame(() => {
    loginContainer.classList.add("visible");
  });
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    showMessage("Please enter both your business email and password.", "error");
    return;
  }

  if (!isValidEmail(email)) {
    showMessage("Please enter a valid business email address.", "error");
    return;
  }

  setLoadingState(true, "Signing in...");

  setTimeout(() => {
    setLoadingState(false, "Sign in to dashboard");
    showMessage(`Welcome back. ${email} has been signed in successfully.`, "success");
    loginForm.reset();
  }, 1400);
});

socialButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const provider = button.dataset.provider || "Social provider";

    setLoadingState(true, `Connecting with ${provider}...`);

    setTimeout(() => {
      setLoadingState(false, "Sign in to dashboard");
      showMessage(`${provider} sign-in is ready to be connected to your backend service.`, "info");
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
