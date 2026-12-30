# Changelog

## 1.0.0 — 2026-12-30

### Added
- Credit-weighted 10-point SGPA, percentage, grade, and division engine (`src/grading.js`)
- Subject analytics (average, median, highest/lowest, grade distribution) (`src/analytics.js`)
- Local result history persistence (`src/storage.js`)
- CSV & TXT marksheet export and print stylesheet (`src/export.js`, `styles/print.css`)
- Light / dark theme toggle with CSS custom properties (`src/theme.js`, `styles/tokens.css`)
- Automated unit tests (`node --test`) and GitHub Actions CI workflow
