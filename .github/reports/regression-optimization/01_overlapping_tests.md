# Overlapping or Redundant Tests

Scope: tests found under `tests/` in this repo: `about.spec.ts`, `about.negative.spec.ts`, `navigation.spec.ts` and a single page object `HomePage.ts`.

Findings (duplication examples):

- Duplication by similar user flow coverage
  - `tests/about.spec.ts` and `tests/navigation.spec.ts` both validate that clicking the About link shows the About heading. These two tests exercise the same user flow (open nav → click About → assert heading).
    - Risk: small UI changes can break both tests; redundancy provides limited extra coverage.

- Duplication caused by setup/fixture misuse
  - Each spec repeats `home = new HomePage(page); await home.goto();` in `test.beforeEach`. This is repeated setup across files and increases runtime without centralizing shared fixtures or leveraging `storageState` or worker-scoped setup.

- Intentional redundancy vs accidental overlap
  - Negative checks in `about.negative.spec.ts` (e.g., verifying absence of non-existent items and incorrect text) overlap with correctness checks in `about.spec.ts`. Some negative checks are useful, but a few assertions (text mismatch) are low-value duplicates of the positive case.

- Outdated test flow risk (example)
  - Tests assume the navigation menu control exists and that About is a link with visible href. Earlier runs showed the About link sometimes present by default or rendered as a non-anchor; this indicates the UI may have multiple variants. Tests that assert specific DOM shapes (anchor+href) are at risk of breaking when the UI changes.

Recommendation summary:
- Consolidate direct duplicates (e.g., the basic About navigation assertion) into a single, well-scoped spec; keep one positive navigation spec and move other assertions to targeted negative/regression tests.
- Centralize repeated setup into fixtures to remove duplication and speed runs.
