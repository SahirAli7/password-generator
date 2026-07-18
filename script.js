// Character sets
const UPPERCASE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE_CHARS = "abcdefghijklmnopqrstuvwxyz";
const NUMBER_CHARS = "0123456789";
const SYMBOL_CHARS = "!@#$%^&*()_+-=[]{}";

// DOM elements
const passwordOutput = document.getElementById("passwordOutput");
const messageEl = document.getElementById("message");
const lengthInput = document.getElementById("lengthInput");
const lengthLabel = document.getElementById("lengthLabel");
const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

// Update length display as slider moves
lengthInput.addEventListener("input", function () {
  lengthLabel.textContent = lengthInput.value;
});

// Generate password
function generatePassword() {
  const length = parseInt(lengthInput.value);

  // Build string of allowed characters from checked options
  let allowedChars = "";
  if (uppercaseCheckbox.checked) allowedChars += UPPERCASE_CHARS;
  if (lowercaseCheckbox.checked) allowedChars += LOWERCASE_CHARS;
  if (numbersCheckbox.checked) allowedChars += NUMBER_CHARS;
  if (symbolsCheckbox.checked) allowedChars += SYMBOL_CHARS;

  // Validate: at least one option must be selected
  if (allowedChars === "") {
    messageEl.style.color = "#ef4444";
    messageEl.textContent = "Please select at least one character type.";
    passwordOutput.value = "";
    copyBtn.disabled = true;
    return;
  }

  // Generate password character by character
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allowedChars.length);
    password += allowedChars[randomIndex];
  }

  passwordOutput.value = password;
  copyBtn.disabled = false;
  messageEl.textContent = "";
}

// Copy password to clipboard
function copyPassword() {
  if (passwordOutput.value === "") return;

  passwordOutput.select();
  navigator.clipboard.writeText(passwordOutput.value);

  messageEl.style.color = "#22c55e";
  messageEl.textContent = "Password copied to clipboard!";

  // Auto-clear message after 2.5 seconds
  setTimeout(function () {
    messageEl.textContent = "";
  }, 2500);
}

// Event listeners
generateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyPassword);

// Generate a password on page load
generatePassword();
