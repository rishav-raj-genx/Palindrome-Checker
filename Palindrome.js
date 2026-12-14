const form = document.getElementById("palindromeForm");
const input = document.getElementById("textInput");
const resultBox = document.getElementById("resultBox");

function normalizeText(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9]/g, "");
}

function reverseText(value) {
  return Array.from(value).reverse().join("");
}

function showStatus(message, statusClass) {
  resultBox.className = "result-box" + (statusClass ? ` ${statusClass}` : "");
  resultBox.textContent = message;
}

function checkPalindrome() {
  const rawValue = input.value.trim();
  const normalized = normalizeText(rawValue);

  if (!normalized) {
    showStatus("Please enter at least one letter or digit to check.", "is-miss");
    return;
  }

  const reversed = reverseText(normalized);
  if (normalized === reversed) {
    showStatus(`"${rawValue}" is a palindrome (${normalized}).`, "is-match");
  } else {
    showStatus(`"${rawValue}" is not a palindrome (${normalized} vs ${reversed}).`, "is-miss");
  }

  input.value = "";
  input.focus();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  checkPalindrome();
});
