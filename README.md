# Anagram Checker - Playwright BDD Framework

A TypeScript BDD port of the [AnagramChecker GitHub project](https://github.com/gopalgoyal/AnagramChecker/). It keeps the original eight word-pair examples and adds numeric-string validation. The same local checker is exercised directly, over HTTP, and through a small web page.

Anagrams are case-insensitive; spaces and punctuation are ignored, and letters and digits are compared. For example, `school master` and `the classroom` match, as do `12-34` and `4321`.

## Requirements

- Node.js 22 or newer
- npm
- PostgreSQL only when running the optional database smoke test

## Setup

```powershell
npm ci
npx playwright install chromium
Copy-Item .env.example .env
```

Edit `.env` if needed. Set `DATABASE_URL` to enable database scenarios; otherwise those scenarios are reported as skipped.

## Run tests

```powershell
npm test                  # Run direct-logic, UI, API, and optional database scenarios
npm run test:logic        # Test the anagram function without HTTP or browser
npm run test:ui           # Test the web form using the Page Object Model
npm run test:api          # Test POST /api/anagram
npm run test:database     # Run the optional PostgreSQL connectivity scenario
npm run test:headed       # Run with a visible browser
npm run report            # Open the HTML report after a run
npm run typecheck         # Type-check framework and test code
```

Playwright starts the local demo service automatically for test runs at `http://127.0.0.1:4173`. The page is also suitable for manual checks: enter words or numeric strings and press **Check**. `POST /api/anagram` accepts `{ "string1": "...", "string2": "..." }` and returns `{ "isAnagram": true }`. Set `BASE_URL` to target a different running app and update the page object/steps if its UI differs.

## Project layout

```text
tests/
  features/       # Gherkin scenarios for direct logic, UI, API, and database
  steps/          # Reusable BDD step definitions
  pages/          # Page Object Model classes
  fixtures/       # Shared Playwright fixtures and scenario state
  support/        # Shared helpers, including the PostgreSQL client
src/
  anagram-checker.ts  # Shared anagram function used by tests and API
demo-server.ts        # Local web page and REST API
playwright.config.ts
```

## Reports and CI

Each run writes an HTML report to `playwright-report/` and JUnit XML to `test-results/junit.xml`. Screenshots, traces, and video are retained on failures. The GitHub Actions workflow installs Chromium, runs the suite, and uploads reports as an artifact.

## GitHub sync

This checkout uses the `.githooks/post-commit` hook to push commits to the configured upstream branch. To enable the same behavior in another clone, run `git config core.hooksPath .githooks`. File edits are not published until committed.

## Extending the framework

- Keep feature files focused on user-visible behavior and use domain language in scenarios.
- Put UI selectors and page actions in page objects; keep step definitions thin and reusable.
- Share scenario-specific data through the typed fixture in `tests/fixtures/test.ts`, not module-level mutable variables.
- Use the `areAnagrams` function for direct logic checks, Playwright's `request` fixture for API checks, and `DatabaseClient` for parameterized PostgreSQL queries.
- Keep credentials in environment variables or CI secrets; do not commit `.env`.
