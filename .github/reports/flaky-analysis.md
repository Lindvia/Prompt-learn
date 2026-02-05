# Playwright Flaky Tests Analysis

Repository: Prompt-learn — tests in `tests/`
Date: 2026-02-05

## 1) Summary of likely root causes (ranked)

- Timing / async (High probability, High impact)
  - Tests wait for `domcontentloaded` but the app performs client-side rendering/hydration after that event; UI anchors sometimes appear later leading to race conditions.

- Selector / DOM stability (High probability, Medium impact)
  - Tests rely on `getByText()` and free-form text matching; text casing, duplicate labels, or UI variants can change matching behavior.

- Test isolation / environment dependency (Medium probability, Medium impact)
  - Running tests against a public/variant-serving site (A/B or feature flags) or running workers in parallel may surface differing UI states.

- Test-design anti-patterns (Medium probability, Low impact)
  - Read-then-act patterns (`count()` then `isVisible()`), ad-hoc skips inside tests, and weak preconditions.

- Insufficient telemetry (Low probability, High impact)
  - Lack of traces, screenshots, DOM snapshots on failure reduces confidence when diagnosing intermittent issues.

> Note: logs available were sufficient to identify symptomatic issues (timing and selector problems), but additional CI artifacts would increase confidence.

## 2) Suggested stabilization improvements (mapped to root causes)

- Fix timing by waiting for a stable UI anchor (maps to Timing)

  Implementation example (in `HomePage.goto()`):

  ```ts
  async goto() {
    await this.page.goto('https://qaplayground.dev/');
    // Wait for a navigation anchor that appears after client render
    await this.page.getByRole('navigation').first().waitFor({ state: 'visible', timeout: 10_000 });
  }
  ```

- Prefer `expect()` waits and Playwright locators' retry behavior (maps to Timing)

  ```ts
  const heading = this.page.getByRole('heading', { name: /welcome to the about page/i });
  await expect(heading).toBeVisible({ timeout: 10_000 });
  const text = (await heading.textContent())?.trim() ?? '';
  ```

- Use robust selectors: `getByRole`, `getByTestId`, or stable attributes (maps to Selector stability)

  - If possible, add `data-testid="nav-about"` to the About link and use `getByTestId('nav-about')`.
  - If you cannot change the app, use `getByRole('link', { name: /^About$/i })`.

- Eliminate TOCTOU patterns (maps to Test-design)

  Bad: `if ((await l.count()) > 0) await l.first().click();` — creates a race.
  Better: `const l = page.getByRole('link', { name: 'About' }); await expect(l).toBeVisible(); await l.click();`

- Improve test isolation and variant handling (maps to Test isolation)

  - Run tests against a controlled staging environment without A/B flags.
  - Add a short probe at test start to detect UI variant and `test.skip()` or gate assertions for unsupported variants.

  Example probe:

  ```ts
  const variant = await page.getByTestId('ui-variant').textContent();
  test.skip(variant === 'unsupported', 'Unsupported UI variant for this test');
  ```

- Add CI failure telemetry (maps to Insufficient telemetry)
  - Enable `trace`, `video`, and `screenshot` on failure in `playwright.config.ts`:

  ```ts
  use: {
    trace: 'on-first-retry',
    video: 'on-first-retry',
    screenshot: 'only-on-failure',
  }
  ```

## 3) Locator strategy review and replacement suggestions

- Current problematic locators found
  - `getByText('Navigation Menu')`, `getByText('About')`, `getByText(/Welcome to the about page/i)`

- Recommended replacements
  - Prefer: `getByRole('button'|'link'|'navigation', { name: /.../i })`
  - Best: `getByTestId('nav-about')` (add `data-testid` to app)
  - For headings: `getByRole('heading', { name: /welcome to the about page/i })`

## 4) Test design and coverage gaps

- Preconditions: tests assume menu closed and single UI variant; add explicit precondition checks or reset flows.
- Variant-awareness: add a small probe to detect A/B or feature flags and skip/adjust tests accordingly.
- Negative/time-based tests: missing tests that assert proper loading indicators or that the UI recovers after JS slowdowns.
- Artifact collection: enable traces/videos/screenshots for CI failures.

## 5) Risk assessment if no action is taken

- Short term: tests may continue to be flaky, increasing CI noise and developer overhead.
- Medium term: flaky tests may be disabled or ignored, reducing test value.
- Long term: missed regressions and increased manual QA effort.

## Additional notes and next steps

- High-ROI immediate actions:
  1. Replace `domcontentloaded` wait with a role-based anchor wait.
  2. Use `expect(locator).toBeVisible()` and `getByRole()` or `getByTestId()`.
  3. Enable traces/videos/screenshots in CI.

- Telemetry to collect on CI failures: Playwright traces, screenshots, `page.content()`, console logs and network logs.

If you want, I can now implement the high-ROI code changes (page-object refactor and config updates) and re-run tests; otherwise this report can be used as a checklist for manual changes.
