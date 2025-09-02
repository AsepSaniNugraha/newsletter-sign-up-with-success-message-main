'use strict';

  const form = document.getElementById("subscribe-form");
  const emailInput = document.getElementById("email");
  const errorMsg = document.getElementById("error-msg");
  const popUp = document.getElementById("pop-up");
  const overlay = document.getElementById("overlay");
  const userEmail = document.getElementById("user-email");
  const dismissBtn = document.getElementById("dismiss-btn");

  form.noValidate = true;

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const showError = (msg) => {
    errorMsg.textContent = msg;
    emailInput.setAttribute("aria-invalid", "true");
    emailInput.style.borderColor = "var(--color-red)";
    emailInput.style.backgroundColor = "hsla(4, 100%, 67%, 0.1)";
  };

  const clearError = () => {
    errorMsg.textContent = "";
    emailInput.removeAttribute("aria-invalid");
    emailInput.style.borderColor = "";
    emailInput.style.backgroundColor = "";
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = emailInput.value.trim();

    if (!isValidEmail(value)) {
      showError("Valid email required");
      emailInput.focus();
      return;
    }

    clearError();
    userEmail.textContent = value;
    overlay.classList.add("active");
    popUp.classList.add("active");
    form.reset();
  });
  
  emailInput.addEventListener("input", () => {
    if (errorMsg.textContent) clearError();
  });

  const closePopup = () => {
    overlay.classList.remove("active");
    popUp.classList.remove("active");
  };
  dismissBtn.addEventListener("click", closePopup);
  overlay.addEventListener("click", closePopup);

