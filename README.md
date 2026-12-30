# Student Result Calculator

A clean, responsive **Student Result, Percentage, Grade & 10-Point SGPA Calculator** built with modern vanilla HTML, CSS, and ES Modules.

## Features

- Dynamic subject rows (marks, max marks, credits) with live input validation
- Overall percentage, **credit-weighted 10-point SGPA**, grade, and division calculation
- Analytics summary: average, median, highest/lowest subject, and grade distribution chart
- **Light / Dark theme** toggle with `localStorage` persistence
- Save, reload, and manage past results locally in the browser
- Export marksheets as **CSV** or **TXT**, plus clean **Print / PDF** layout
- Automated unit tests using Node's built-in test runner (`node --test`) and GitHub Actions CI

## Project Structure

```text
student-result-calculator/
├── index.html
├── package.json
├── docs/
│   └── GRADING_SCALE.md
├── src/
│   ├── analytics.js
│   ├── app.js
│   ├── export.js
│   ├── grading.js
│   ├── storage.js
│   ├── theme.js
│   └── ui.js
├── styles/
│   ├── main.css
│   ├── print.css
│   └── tokens.css
├── tests/
│   ├── analytics.test.js
│   ├── export.test.js
│   └── grading.test.js
└── .github/workflows/ci.yml
```

## Usage

Open `index.html` using a local static server (required for ES modules), for example:

```bash
npx serve .
```

## Running Tests

```bash
npm test
```

## Grading Reference

See [`docs/GRADING_SCALE.md`](docs/GRADING_SCALE.md) for the complete grade table and SGPA formula.

## License

MIT License © 2026 Khushi Gill
