const form = document.getElementById("registrationForm");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const ageInput = document.getElementById("age");
const formStatus = document.getElementById("formStatus");

const validators = {
  fullName(value) {
    const words = value.trim().split(/\s+/).filter(Boolean);

    if (!value.trim()) {
      return "Full Name is required.";
    }

    if (words.length < 2) {
      return "Full Name must contain at least 2 words.";
    }

    return "";
  },

  email(value) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!value.trim()) {
      return "Email Address is required.";
    }

    if (!emailPattern.test(value.trim())) {
      return "Enter a valid email address.";
    }

    return "";
  },

  password(value) {
    const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

    if (!value) {
      return "Password is required.";
    }

    if (!passwordPattern.test(value)) {
      return "Password must be at least 8 characters and include an uppercase letter, a number, and a special character.";
    }

    return "";
  },

  confirmPassword(value) {
    if (!value) {
      return "Confirm Password is required.";
    }

    if (value !== passwordInput.value) {
      return "Confirm Password must match the Password field.";
    }

    return "";
  },

  age(value) {
    if (!value.trim()) {
      return "Age is required.";
    }

    if (!/^\d+$/.test(value.trim())) {
      return "Age must be a valid number.";
    }

    if (Number(value) < 18) {
      return "Age must be 18 or older.";
    }

    return "";
  }
};

function setFormFieldState(input, message) {
  const errorElement = document.getElementById(`${input.id}Error`);
  errorElement.textContent = message;
  input.classList.toggle("invalid", Boolean(message));
  input.classList.toggle("valid", !message && input.value.trim() !== "");
}

function validateField(input) {
  const validator = validators[input.name];
  const message = validator ? validator(input.value) : "";
  setFormFieldState(input, message);
  return message;
}

function validateForm() {
  const inputs = [
    fullNameInput,
    emailInput,
    passwordInput,
    confirmPasswordInput,
    ageInput
  ];

  return inputs.map((input) => validateField(input)).filter(Boolean);
}

function clearStatus() {
  formStatus.textContent = "";
  formStatus.className = "status";
}

[fullNameInput, emailInput, passwordInput, confirmPasswordInput, ageInput].forEach((input) => {
  input.addEventListener("input", () => {
    clearStatus();
    validateField(input);

    if (input === passwordInput && confirmPasswordInput.value) {
      validateField(confirmPasswordInput);
    }
  });

  input.addEventListener("blur", () => {
    validateField(input);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearStatus();

  const errors = validateForm();

  if (errors.length > 0) {
    window.alert(errors.join("\n"));
    return;
  }

  formStatus.textContent = "Registration successful.";
  formStatus.classList.add("success");
  window.alert("Registration successful.");
  form.reset();

  [fullNameInput, emailInput, passwordInput, confirmPasswordInput, ageInput].forEach((input) => {
    input.classList.remove("valid", "invalid");
    setFormFieldState(input, "");
  });
});