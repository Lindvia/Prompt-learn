# Execution Time Optimization Opportunities

1) Reduce cross-browser runs for fast feedback
- PRs: run only `chromium` for `smoke` packs (fast). Run other browsers in nightly or release.

2) Use worker-level fixtures and `storageState`
- Create a `worker`-scoped authenticated `storageState` fixture for any logged-in flows; this eliminates repeated UI logins.

3) Partition tests into fast vs slow packs
- Tag fast tests with `@smoke` and configure CI to run those first. Defer longer regression tests to nightly or when merging to main.

4) Avoid unnecessary page navigations
- When multiple tests interact with same initial page state, use worker-scoped `home` fixture so opening the page is done once per worker instead of once per test.

5) Parallelization tuning
- In `playwright.config.ts`, tune `workers` based on CI runner capacity. The repo currently sets `workers: 1` on CI — consider increasing if CI machines have capacity.

6) Use API or fixture-based state setup for heavy flows
- For flows that don't require full UI validation (e.g., creating test data), use `APIRequestContext` to prepare data via API and only validate critical UI paths.

7) Cache Playwright browsers between runs (CI)
- Use Playwright's caching strategies in CI to avoid repeated browser downloads; use container images with browsers preinstalled.

Estimated ROI (quick wins):
- Worker-scoped `home` fixture: high ROI (reduces navigation overhead). 
- PR-run chromium-only smoke: high ROI (faster feedback, lower CI cost).
- StorageState for auth: medium-high ROI if many auth tests.
