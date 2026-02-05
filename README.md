# Prompt-learn — Playwright Tests

This repository contains Playwright end-to-end tests and related reports.

Contents
- `tests/` — Playwright test specs and page-objects
- `.github/reports/` — Generated analysis and reports (flaky analysis, regression optimizations, release support)
- `playwright.config.ts` — Playwright configuration

Quick start

Install dependencies:

```bash
npm install
npx playwright install
```

Run the full test suite (all browsers):

```bash
npx playwright test
```

Run a single spec (example):

```bash
npx playwright test tests/about.spec.ts
```

Run a smoke navigation pack locally (example):

```bash
npx playwright test --grep @smoke
```

CI notes
- `playwright.config.ts` is configured to capture traces, videos and screenshots for failed tests (see `use` section).
- For fast PR feedback, consider running a chromium-only smoke pack.

If you want, I can open a branch and create a PR with these changes.
