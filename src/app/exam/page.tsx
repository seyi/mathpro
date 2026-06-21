"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Icon } from "@/components/Icon";
import { clsx } from "@/lib/clsx";
import { useApp } from "@/lib/app-context";
import { getExam, getSubject } from "@/lib/exams";
import { getQuestions } from "@/lib/questions";

const LETTERS = ["A", "B", "C", "D", "E", "F"];
const TOTAL_SECONDS = 30 * 60;

export default function ExamPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-on-surface-variant">Loading…</div>}>
      <ExamRunner />
    </Suspense>
  );
}

function ExamRunner() {
  const params = useSearchParams();
  const subjectId = params.get("subject") ?? undefined;
  const { examId } = useApp();
  const exam = getExam(examId);
  const subject = subjectId ? getSubject(examId, subjectId) : undefined;

  const questions = useMemo(
    () => getQuestions(examId, subjectId),
    [examId, subjectId]
  );

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => questions.map(() => null)
  );
  const [flagged, setFlagged] = useState<Set<number>>(new Set());
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [finished, setFinished] = useState(false);

  // Countdown timer. Stops once time runs out or the session is finished;
  // the "time up" terminal state is derived below rather than set here.
  useEffect(() => {
    if (finished || secondsLeft <= 0) return;
    const t = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [secondsLeft, finished]);

  if (questions.length === 0) {
    return <EmptyState label={subject?.name ?? exam.shortName} />;
  }

  if (finished || secondsLeft <= 0) {
    return <Results questions={questions} answers={answers} title={subject?.name ?? exam.shortName} />;
  }

  const question = questions[index];
  const answered = selected !== null;
  const isCorrect = answered && selected === question.correctIndex;
  const progress = ((index + (answered ? 1 : 0)) / questions.length) * 100;

  function choose(i: number) {
    if (answered) return;
    setSelected(i);
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = i;
      return next;
    });
  }

  function advance() {
    if (index + 1 >= questions.length) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(answers[index + 1] ?? null);
  }

  function toggleFlag() {
    setFlagged((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-on-background">
      {/* Top progress line */}
      <div className="fixed top-0 left-0 z-[60] h-1.5 w-full bg-surface-container-highest">
        <div
          className="h-full rounded-r-full bg-secondary transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 flex w-full items-center justify-between bg-[#f6faff]/80 px-6 py-4 backdrop-blur-md">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-high text-primary">
            <Icon name={subject?.icon ?? "assignment"} />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight tracking-tight text-[#1A56DB]">
              {subject?.name ?? `${exam.shortName} Mock`}
            </h1>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Question {index + 1}/{questions.length}
            </p>
          </div>
        </Link>
        <div className="flex items-center gap-4 rounded-xl bg-surface-container-low px-4 py-2">
          <Icon name="timer" className="text-xl text-secondary" />
          <span className="font-mono font-bold text-on-surface">{formatTime(secondsLeft)}</span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-grow px-6 pt-8 pb-32">
        {/* Question card */}
        <section className="mb-10">
          <div className="relative overflow-hidden rounded-2xl bg-surface-container-lowest p-8 shadow-sm shadow-blue-900/5">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary" />
            <h2 className="text-2xl font-bold leading-tight text-on-surface md:text-3xl">
              {question.prompt}
            </h2>
          </div>
        </section>

        {/* Options */}
        <section className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {question.options.map((option, i) => {
            const isPicked = selected === i;
            const isAnswer = i === question.correctIndex;
            const state = !answered
              ? "idle"
              : isAnswer
                ? "correct"
                : isPicked
                  ? "wrong"
                  : "idle";
            return (
              <button
                key={i}
                data-testid="quiz-option"
                onClick={() => choose(i)}
                disabled={answered}
                className={clsx(
                  "group flex items-center rounded-xl border-2 p-5 text-left transition-all active:scale-[0.98]",
                  state === "idle" &&
                    "border-transparent bg-surface-container-lowest hover:border-outline-variant",
                  state === "correct" && "border-emerald-500 bg-emerald-50 ring-4 ring-emerald-500/10",
                  state === "wrong" && "border-error bg-error-container/40 ring-4 ring-error/10"
                )}
              >
                <div
                  className={clsx(
                    "mr-4 flex h-10 w-10 items-center justify-center rounded-lg font-bold transition-colors",
                    state === "idle" &&
                      "bg-surface-container-low text-on-surface-variant group-hover:bg-primary-fixed group-hover:text-primary",
                    state === "correct" && "bg-emerald-500 text-white",
                    state === "wrong" && "bg-error text-white"
                  )}
                >
                  {LETTERS[i]}
                </div>
                <span className="text-lg font-semibold text-on-surface">{option}</span>
                {state === "correct" && (
                  <Icon name="check_circle" filled className="ml-auto text-emerald-600" />
                )}
                {state === "wrong" && (
                  <Icon name="cancel" filled className="ml-auto text-error" />
                )}
              </button>
            );
          })}
        </section>

        {/* Feedback */}
        {answered && (
          <section
            data-testid="quiz-feedback"
            className={clsx(
              "flex flex-col items-start gap-4 rounded-2xl p-6 md:flex-row md:items-center",
              isCorrect ? "bg-[#e7f3ff]" : "bg-error-container/40"
            )}
          >
            <div
              className={clsx(
                "flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full",
                isCorrect ? "bg-primary" : "bg-error"
              )}
            >
              <Icon name={isCorrect ? "verified" : "priority_high"} filled className="text-2xl text-white" />
            </div>
            <div className="flex-grow">
              <h4 className={clsx("mb-1 font-bold", isCorrect ? "text-primary" : "text-error")}>
                {isCorrect ? "Excellent Work!" : "Not quite — here's why"}
              </h4>
              <p className="text-sm leading-relaxed text-tertiary-container">
                {question.explanation}
              </p>
            </div>
          </section>
        )}
      </main>

      {/* Action bar */}
      <footer className="fixed bottom-0 left-0 z-50 w-full bg-[#f6faff]/90 px-6 py-6 shadow-[0_-8px_30px_rgb(0,0,0,0.04)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <div className="flex gap-3">
            <button
              onClick={advance}
              className="rounded-xl bg-surface-container-high px-6 py-3 font-bold text-on-surface-variant transition-colors hover:bg-surface-dim active:scale-95"
            >
              Skip
            </button>
            <button
              onClick={toggleFlag}
              className={clsx(
                "flex items-center gap-2 rounded-xl px-6 py-3 font-bold transition-colors active:scale-95",
                flagged.has(index)
                  ? "bg-amber-100 text-amber-700"
                  : "bg-surface-container-high text-on-surface-variant hover:bg-surface-dim"
              )}
            >
              <Icon name="flag" filled={flagged.has(index)} className="text-lg" />
              <span className="hidden sm:inline">
                {flagged.has(index) ? "Flagged" : "Flag for Review"}
              </span>
            </button>
          </div>
          <button
            data-testid="quiz-next"
            onClick={advance}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-b from-primary-container to-secondary px-10 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-all duration-150 active:scale-95"
          >
            {index + 1 >= questions.length ? "Finish" : "Next"}
            <Icon name="arrow_forward" />
          </button>
        </div>
      </footer>
    </div>
  );
}

function Results({
  questions,
  answers,
  title,
}: {
  questions: { correctIndex: number }[];
  answers: (number | null)[];
  title: string;
}) {
  const correct = questions.reduce(
    (n, q, i) => n + (answers[i] === q.correctIndex ? 1 : 0),
    0
  );
  const pct = Math.round((correct / questions.length) * 100);
  const grade = pct >= 90 ? "A+" : pct >= 75 ? "A" : pct >= 60 ? "B" : pct >= 50 ? "C" : "D";

  return (
    <div className="flex min-h-screen items-center justify-center bg-mesh-pattern p-6">
      <div
        data-testid="quiz-results"
        className="w-full max-w-md rounded-3xl bg-surface-container-lowest p-8 text-center shadow-[0_24px_48px_rgba(26,86,219,0.08)]"
      >
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary/5">
          <span className="text-4xl font-extrabold text-primary">{grade}</span>
        </div>
        <h2 className="mb-1 text-2xl font-bold text-on-surface">Session Complete!</h2>
        <p className="mb-6 text-on-surface-variant">{title}</p>
        <div className="mb-8 grid grid-cols-3 gap-3">
          <Stat value={`${pct}%`} label="Score" />
          <Stat value={`${correct}`} label="Correct" />
          <Stat value={`${questions.length - correct}`} label="Missed" />
        </div>
        <div className="flex flex-col gap-3">
          <Link
            href="/dashboard"
            className="rounded-2xl bg-gradient-to-b from-primary-container to-primary py-4 font-bold text-white shadow-xl shadow-primary/20 active:scale-[0.98]"
          >
            Back to Dashboard
          </Link>
          <Link
            href="/parent"
            className="rounded-2xl bg-surface-container-high py-4 font-bold text-on-surface active:scale-[0.98]"
          >
            View Progress Report
          </Link>
        </div>
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-surface-container-low p-4">
      <p className="text-2xl font-bold text-on-surface">{value}</p>
      <p className="text-[10px] font-bold uppercase tracking-wider text-outline">{label}</p>
    </div>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-mesh-pattern p-6 text-center">
      <Icon name="hourglass_empty" className="text-5xl text-outline" />
      <h2 className="text-xl font-bold text-on-surface">No questions yet for {label}</h2>
      <p className="max-w-xs text-on-surface-variant">
        This practice bank is coming soon. Try another subject in the meantime.
      </p>
      <Link
        href="/dashboard"
        className="mt-2 rounded-xl bg-primary px-6 py-3 font-bold text-white active:scale-95"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}

function formatTime(total: number) {
  const m = Math.floor(total / 60)
    .toString()
    .padStart(2, "0");
  const s = (total % 60).toString().padStart(2, "0");
  return `00:${m}:${s}`;
}
