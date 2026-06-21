# Architecture

CommonPrep NG is a Next.js (App Router) application that helps Nigerian pupils
prepare for secondary-school entrance examinations. This document describes how
the codebase is organised and the conventions to follow when extending it.

## Status

**Phase 0 — frontend prototype.** Authentication and progress data are
simulated and persisted to `localStorage`. There is no backend or database yet.
The code is structured so that a real backend can be introduced behind the
existing `lib/` boundary without rewriting the UI (see [Backend boundary](#backend-boundary)).

## Tech stack

| Concern        | Choice                                                        |
| -------------- | ------------------------------------------------------------- |
| Framework      | Next.js 16, App Router, React 19, TypeScript                  |
| Styling        | Tailwind CSS v4 with Material 3 tokens in `globals.css`       |
| Fonts/icons    | `next/font` (Plus Jakarta Sans + Inter), Material Symbols     |
| Client state   | React Context (`AppProvider`) + `localStorage`                |
| Unit tests     | Vitest                                                        |
| E2E tests      | Playwright                                                    |

## Directory map

```
src/
  app/                 App Router routes (one folder per screen)
    layout.tsx         Root layout: fonts, icon font, <AppProvider>
    page.tsx           Splash → redirect to /dashboard or /register
    login/             Log in
    register/          Public landing + sign-up
    dashboard/         Student home
    exam/              Interactive quiz + results
    parent/            Parent progress dashboard
    settings/          Profile / preferences / log out
    globals.css        Tailwind import + Material 3 theme tokens + utilities
  components/           Reusable presentational components
    Icon.tsx           Material Symbols wrapper
    TopBar.tsx         Fixed top app bar
    BottomNav.tsx      Mobile bottom navigation (active via usePathname)
    ExamSwitcher.tsx   Exam-type dropdown (writes to AppProvider)
  lib/                 Framework-agnostic logic and data access
    exams.ts           Exam types + subjects (the "catalogue")
    questions.ts       Question bank + getQuestions()
    app-context.tsx    AppProvider / useApp() — session + selected exam
    clsx.ts            Tiny className combiner
docs/                  This documentation
assets/                Original design mocks (HTML)
e2e/                   Playwright specs
```

## Layers and data flow

```
  app/* (routes, "use client")
        │   read/write
        ▼
  lib/app-context  ──persists──▶  localStorage
        │
        │   reads catalogue + questions
        ▼
  lib/exams  ·  lib/questions   (pure data + selectors today)
```

- **Routes** own page composition and local UI state (current question,
  selected answer, timer, dropdown open/closed).
- **`lib/app-context`** holds cross-page state: the simulated `user` and the
  currently selected `examId`. It hydrates from `localStorage` after mount to
  stay SSR-safe, exposing a `ready` flag so callers can avoid flashing defaults.
- **`lib/exams` / `lib/questions`** are the data access layer. Today they return
  in-memory seed data through plain selector functions
  (`getExam`, `getSubject`, `getQuestions`). These are the functions that will
  later call an API.

## Conventions

- **Components are presentational**; data and persistence live in `lib/`.
- **Client vs server:** pages that use state, effects, or context start with
  `"use client"`. Keep components server-renderable unless they need the client.
- **Styling:** use the Material 3 token utilities (`bg-surface-container-lowest`,
  `text-on-surface-variant`, …) defined in `globals.css`. Avoid raw hex except
  for the brand accent `#1A56DB` already used in the mocks. Combine conditional
  classes with `clsx` from `lib/clsx`.
- **Icons:** use `<Icon name="..." />`; `filled` toggles the FILL axis.
- **IDs are stable strings** (`subjectId`, `examId`, question `id`) so they can
  map to backend records later.
- **`useSearchParams`** must sit inside a `<Suspense>` boundary (see `app/exam`).

## State model

```ts
// lib/app-context.tsx
interface AppState {
  user: SimUser | null;   // simulated session
  examId: ExamId;         // 'common-entrance' | 'command' | 'isl'
  ready: boolean;         // localStorage hydration complete
  login / logout / setExamId
}
```

Persisted under the `commonprep.state.v1` localStorage key. Bump the version
suffix when the persisted shape changes.

## Exam catalogue

`lib/exams.ts` is the single source of truth for which exams and subjects exist.
Common Entrance is fully seeded; Command and ISL are present but flagged
`available: false` and currently reuse the Common Entrance question bank until
their own banks are added. The `ExamSwitcher` and dashboard read this catalogue,
so adding an exam or subject there propagates through the UI automatically.

## Backend boundary

When a backend is introduced, the seams are already in place:

1. **Auth** — replace the simulated `login/logout` in `app-context` with calls
   to the auth provider; keep the same `AppState` surface so pages don't change.
2. **Catalogue & questions** — make `getExam` / `getQuestions` async (or wrap in
   a data-fetching hook / server component) backed by the database. Their
   signatures already take `examId` / `subjectId`.
3. **Progress** — quiz results are currently local; introduce a `lib/progress`
   module and route handlers under `app/api/` to persist attempts, then feed the
   dashboard and parent screens from it.

See [ROADMAP.md](./ROADMAP.md) for the sequencing.
