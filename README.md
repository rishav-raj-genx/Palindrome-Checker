# Palindrome Checker

A minimalist client-side web utility built with HTML, CSS, and vanilla JavaScript to check whether words, numbers, or phrases read identically forwards and backwards.

**Live Demo:** [https://rishav-raj-genx.github.io/Palindrome-Checker/](https://rishav-raj-genx.github.io/Palindrome-Checker/)

## Features

- **Normalized Phrase Comparison:** Strips whitespace, punctuation, and case differences before reversing alphanumeric characters (`A man, a plan, a canal: Panama` -> palindrome).
- **Unicode-Safe Reversal:** Uses `Array.from(value).reverse().join("")` to reverse code points cleanly.
- **Empty & Punctuation-Only Guard:** Rejects empty or non-alphanumeric strings with an inline `aria-live` status prompt instead of marking `""` as a false-positive palindrome.
- **Accessible Form UX:** Supports `Enter` key submission and instant green/red result feedback with zero blocking alerts.

## Tech Stack

- HTML5 & CSS3 (responsive card layout)
- Vanilla JavaScript (`ES6+`, `textContent` output)

## Project Structure

```text
Palindrome-Checker/
├── index.html       # Semantic form card and status container
├── Palindrome.css   # Dark gradient UI and responsive mobile rules
├── Palindrome.js    # Alphanumeric normalization, reversal, and feedback logic
└── LICENSE          # MIT License
```

## Running Locally

No build step is required. Serve the repository directory over HTTP:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

## Limitations

- Normalizes ASCII alphanumeric characters (`a-z`, `0-9`) cleanly; accented Latin characters are stripped unless handled specifically.
- No automated test suite is configured.

## License

Licensed under the [MIT License](LICENSE).
