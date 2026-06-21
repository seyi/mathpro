# CommonPrep NG

A Next.js study app that helps Nigerian children prepare for secondary-school
entrance examinations — the **National Common Entrance Examination** (for Federal
"Unity" Colleges) plus other entrance exams such as the **Command/Military Schools**
and **International School Lagos** entrance exams.

This is a **frontend prototype**: authentication and progress data are simulated
with mock data and persisted to `localStorage`. There is no backend yet.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (Material 3 palette defined as theme tokens in `globals.css`)
- Fonts: Plus Jakarta Sans (headings) + Inter (body) via `next/font`; Material Symbols icons

## Getting started

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint    # eslint
```

## Routes

| Route        | Screen                                                            |
| ------------ | ---------------------------------------------------------------- |
| `/`          | Splash → redirects to `/dashboard` (logged in) or `/register`    |
| `/register`  | Public landing + sign-up                                         |
| `/login`     | Log in                                                           |
| `/dashboard` | Student home: streak, progress ring, subjects, timed-mock CTA, exam switcher |
| `/exam`      | Interactive quiz: timer, A–D options, instant feedback, results  |
| `/parent`    | Parent progress dashboard: KPIs, weekly trend, subject breakdown |
| `/settings`  | Profile, active exam, preferences, log out                       |

`/exam?subject=<id>` practises a single subject; `/exam` runs a full mock.

## Project structure

```
src/
  app/            # routes (App Router)
  components/     # Icon, TopBar, BottomNav, ExamSwitcher
  lib/
    exams.ts      # exam types (Common Entrance seeded; Command + ISL stubbed) & subjects
    questions.ts  # seeded question bank
    app-context.tsx  # simulated user + selected exam, persisted to localStorage
```

## Adding exam content

- New subjects: edit `src/lib/exams.ts`.
- New questions: add to the bank in `src/lib/questions.ts` (keyed by `subjectId`).
- Other exam types (Command, ISL) are present in the selector but reuse the
  Common Entrance bank until their own banks are seeded.

The original design mocks live in `assets/`.
