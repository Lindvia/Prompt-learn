# Refactoring and Merge Recommendations

1) Centralize setup using fixtures
- Problem: `home = new HomePage(page); await home.goto();` is repeated in `beforeEach` across specs.
- Recommendation: create a `tests/fixtures.ts` that exports a `baseTest` with a `home` fixture:

```ts
// tests/fixtures.ts
import { test as base, expect } from '@playwright/test';
import { HomePage } from './page-objects/HomePage';

export const test = base.extend<{ home: HomePage }>({
  home: async ({ page }, use) => {
    const home = new HomePage(page);
    await home.goto();
    await use(home);
  }
});
export { expect };
```

Use `import { test, expect } from '../tests/fixtures'` in specs to avoid repeating navigation.

2) Use `storageState` for authenticated flows (if applicable)
- If future tests include login, use a worker-level `auth` fixture that loads `storageState` once per worker to avoid repeated UI logins.

3) Page-object cleanup and selector strategy
- Keep page-object methods deterministic and returning values rather than asserting inside. Use `expect` in tests for final assertions. Use role-based locators and encourage `data-testid` hooks in app code.

4) Merge low-value duplicates
- Merge the single About navigation assertion into one canonical spec and remove near-duplicate checks from `navigation.spec.ts` while keeping navigation-specific checks (hrefs, toggle) in `navigation.spec.ts`.

5) Testing anti-patterns to remove
- Avoid `count()` + `first().isVisible()` sequences — use `expect(locator).toBeVisible()` which retries.
- Avoid `test.skip()` inside tests to silence deterministic failures — prefer variant gating at the start of the test with a probe.
