# Suggested Grouping Into Regression Packs

Goal: reduce CI cost by running focused packs (smaller suites) for frequent changes and full suites for release gates.

Suggested packs (by journey / coverage area):

- Pack: `smoke/navigation` (very fast, run on every pull request)
  - Tests included: single positive navigation test (open homepage → open nav → click About → assert heading). Use `tests/about.spec.ts` or a consolidated `tests/smoke/navigation.spec.ts`.

- Pack: `regression/navbar` (run nightly or pre-merge for larger changes)
  - Tests included: `tests/navigation.spec.ts` (link presence, hrefs, toggle behavior), negative menu tests from `about.negative.spec.ts` that target nav state.

- Pack: `regression/content` (run on release or major changes)
  - Tests included: page content validations (About page text, UX checks), accessibility smoke if added.

- Pack: `full-e2e` (run on release only)
  - Tests included: all specs across browsers, device emulations and long-running flows.

Mapping rationale:
- Group by user journey (Navigation, Content) rather than by test file to reduce overlap and parallelize unrelated packs.
- Keep `smoke/navigation` minimal to provide fast feedback for UI navigation regressions.

Execution cadence recommendation:
- PRs: run `smoke/navigation` (fast) and lint only.
- Nightly: run `regression/navbar` + `regression/content` across browsers (or single browser in nightly, full cross-browser weekly).
- Release: run `full-e2e` across all projects and devices.
