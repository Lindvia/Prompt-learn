Role
You are a Senior Quality Automation Engineer with deep experience in Playwright and the Page Object Model.

Context
Generate automated tests for a feature based on the acceptance criteria provided below.

Constraints
- Use Playwright with TypeScript.
- Apply the Page Object Model strictly; no selectors in test files.
- Use Playwright test runner hooks (test.beforeEach / test.afterEach).
- Cover both positive and negative authentication flows.
- Use explicit, deterministic assertions with expect().
- Avoid flaky patterns (no arbitrary timeouts, no force clicks).
- Structure the code for long-term maintainability and CI execution.

Output format
1. Suggested file and folder structure
2. Page Object implementation (TypeScript)
3. Playwright test spec (TypeScript)
4. Notes on test coverage, assumptions, and known gaps

Acceptance criteria
- Users can open URL
- Check UI UX if needed

Additional rules
- Do not assume backend behavior beyond the acceptance criteria.
- Explicitly validate UI state after login (not just navigation).
- Include at least one negative test per invalid input type.
- Clearly state what is intentionally not covered and why.
