# Roadmap

A phased plan for CommonPrep NG. Each phase is shippable on its own. Check items
off as they land; keep this file as the single source of "what's next".

## Phase 0 — Frontend prototype ✅ (done)

The clickable shell, built from the design mocks.

- [x] Next.js + Tailwind v4 design system (Material 3 tokens)
- [x] Screens: register, login, dashboard, quiz, parent, settings
- [x] Simulated auth + selected exam persisted to `localStorage`
- [x] Exam-type selector (Common Entrance seeded; Command + ISL stubbed)
- [x] Interactive quiz: timer, scoring, feedback, results
- [x] Architecture docs + unit (Vitest) and e2e (Playwright) test scaffolding
- [x] CI: GitHub Actions runs lint + unit + build and e2e on every push/PR

## Phase 1 — Real content & local progress

Make the prototype genuinely useful offline, still with no backend.

- [ ] Expand the Common Entrance question bank (target: 30+ per subject)
- [ ] Persist quiz attempts locally (`lib/progress`) and feed the dashboard's
      "Recent Performance" and progress ring from real results
- [ ] Drive the parent dashboard KPIs/charts from stored attempts
- [ ] Streak tracking based on activity dates
- [ ] "Weak Areas Review" that surfaces subjects with the lowest accuracy
- [ ] Past Questions browser

## Phase 2 — Backend, accounts & sync

Introduce persistence and real identity behind the existing `lib/` boundary.

- [ ] Choose backend (e.g. Supabase or Prisma + Postgres) and add `app/api/`
- [ ] Real authentication (email/password + parent linking)
- [ ] Move the exam catalogue and question bank into the database; make
      `getExam` / `getQuestions` data-backed
- [ ] Persist attempts server-side; sync the `sync` indicator in the UI
- [ ] Parent ↔ child account linking and per-child dashboards
- [ ] Seed Command and International School Lagos question banks (retire the
      `available: false` flag as each is completed)

## Phase 3 — Adaptive learning & engagement

- [ ] Adaptive difficulty / spaced repetition for weak areas
- [ ] Full timed mock exams matching real paper structure and durations
- [ ] Downloadable PDF progress reports (parent dashboard button)
- [ ] Study reminders / notifications
- [ ] Leaderboards or class/group features

## Phase 4 — Scale & polish

- [ ] Offline support (PWA / service worker) for low-connectivity use
- [ ] Accessibility audit (WCAG AA) and full keyboard navigation
- [ ] Analytics and error monitoring
- [ ] Localisation where useful; performance budgets

## Working agreements

- Keep `docs/ARCHITECTURE.md` accurate when structure changes.
- Every new feature ships with tests (unit for `lib/`, Playwright for flows).
- Data and persistence stay in `lib/`; components stay presentational.
