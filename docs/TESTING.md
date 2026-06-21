# Testing

Two layers:

- **Unit tests (Vitest)** — pure logic in `src/lib/` (catalogue selectors,
  question bank, helpers). Fast, no browser. Files: `src/**/*.test.ts`.
- **End-to-end tests (Playwright)** — real user flows through the running app in
  a browser. Files: `e2e/*.spec.ts`.

## Commands

```bash
npm test            # run unit tests once (vitest run)
npm run test:watch  # unit tests in watch mode
npm run test:e2e    # Playwright e2e (auto-starts the dev server)
npm run test:e2e:ui # Playwright interactive UI mode
```

First-time Playwright setup downloads the browser:

```bash
npx playwright install chromium
```

## What to test where

| Kind of change            | Test it with                                  |
| ------------------------- | --------------------------------------------- |
| `lib/` selector or helper | Vitest unit test next to the file             |
| New exam type / subject   | Vitest (catalogue) + Playwright (switcher)    |
| New question content      | Vitest (bank invariants)                      |
| New screen / user flow    | Playwright spec in `e2e/`                     |

We deliberately do **not** unit-test React components that only compose markup —
Playwright covers the rendered UI, which keeps the unit suite free of Next.js and
context mocking.

## Conventions

- Unit tests are co-located: `exams.ts` → `exams.test.ts`.
- E2E specs are independent and reset browser state between tests (Playwright
  gives each test a fresh context, so `localStorage` starts empty).
- Prefer asserting on user-visible text/roles (`getByRole`, `getByText`) over CSS
  selectors so tests survive styling changes.
- Keep e2e specs deterministic: the quiz timer starts at 30:00, so tests have
  ample time; never assert on wall-clock timing.

## CI

`.github/workflows/ci.yml` runs on every push to `main` and every pull request:

- **verify** job — `npm run lint`, `npm test`, `npm run build`
- **e2e** job — `npm run test:e2e` (Playwright browsers are cached between runs;
  the HTML report is uploaded as a build artifact)

Run all of these locally before pushing to catch failures early.
