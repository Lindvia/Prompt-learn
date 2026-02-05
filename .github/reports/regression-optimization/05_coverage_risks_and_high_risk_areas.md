# Coverage Risk and High-Risk Areas

High-risk areas if refactor/merge applied:

- UI-variant handling (High risk)
  - The app serves multiple UI variants (observed: About link visible by default vs hidden and anchor vs non-anchor). If you merge/remove tests that validated alternate DOM shapes you may lose coverage for other variants. Mitigation: add a small probe test that records the variant and route assertions accordingly.

- Over-consolidation (Medium risk)
  - Merging similar tests too aggressively removes guard rails; keep at least one canonical test per critical user journey.

- Fixture refactor side-effects (Medium risk)
  - Introducing worker-scoped fixtures (e.g., `home`) can hide flaky state reset between tests. Ensure fixtures clean up or use separate contexts per test where isolation is required.

- CI parallelism changes (Medium risk)
  - Increasing workers may expose previously hidden flakiness. Run increased-parallel runs in a staging CI job first.

Coverage gaps currently present

- Accessibility checks: none present — consider adding quick `axe` runs for critical pages.
- No API-based setup: some flows could be moved to API setup to speed tests and reduce UI brittleness.

Final recommendations

- Apply incremental refactors: introduce `home` fixture and move duplicated setup first, then consolidate duplicate test cases in a second PR.
- Add variant probe and CI artifact capture (trace/video) before merging large refactors.
