"use client";

import Link from "next/link";
import { TopBar } from "@/components/TopBar";
import { BottomNav } from "@/components/BottomNav";
import { Icon } from "@/components/Icon";
import { ExamSwitcher } from "@/components/ExamSwitcher";
import { useApp } from "@/lib/app-context";
import { getExam } from "@/lib/exams";

const PROGRESS = 72;

export default function DashboardPage() {
  const { user, examId } = useApp();
  const exam = getExam(examId);
  const firstName = (user?.name ?? "Emeka").split(" ")[0];
  const initials = firstName.slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-background pb-32 text-on-background">
      <TopBar initials={initials} />

      <main className="mx-auto max-w-4xl space-y-8 px-6 pt-24">
        {/* Welcome */}
        <section className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-on-surface">
              Hello, {firstName}!
            </h1>
            <div className="flex items-center rounded-full bg-white px-3 py-1 shadow-sm shadow-blue-900/5">
              <span className="text-sm">🔥</span>
              <span className="ml-1 text-xs font-bold text-on-surface-variant">
                12 DAY STREAK
              </span>
            </div>
            <div className="ml-auto">
              <ExamSwitcher />
            </div>
          </div>
          <p className="text-on-surface-variant">
            Ready to ace your {exam.shortName} today?
          </p>
        </section>

        {/* Bento: progress + CTA */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="flex flex-col items-center justify-center space-y-4 rounded-xl bg-surface-container-lowest p-6 shadow-sm shadow-blue-900/5 md:col-span-1">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-on-surface-variant">
              Progress Today
            </h3>
            <div className="relative flex h-32 w-32 items-center justify-center">
              <div
                className="flex h-full w-full items-center justify-center rounded-full"
                style={{
                  background: `conic-gradient(from 0deg, #1A56DB ${PROGRESS}%, #dce3eb 0%)`,
                }}
              >
                <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-2xl font-bold text-primary">{PROGRESS}%</span>
                </div>
              </div>
            </div>
            <p className="text-xs font-medium text-on-surface-variant">3/5 Goals Met</p>
          </div>

          <Link
            href="/exam"
            className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-primary p-8 shadow-xl shadow-blue-900/20 md:col-span-2"
          >
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -left-6 -bottom-6 h-32 w-32 rounded-full bg-secondary/20 blur-xl" />
            <div className="relative z-10">
              <h2 className="mb-2 text-2xl font-bold text-white">Timed Mock Exam</h2>
              <p className="max-w-xs text-sm text-primary-fixed-dim">
                Simulate the real exam experience with questions across all subjects.
              </p>
            </div>
            <div className="relative z-10 mt-8">
              <span className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-bold text-primary shadow-lg transition-all duration-150 group-hover:bg-surface-bright group-active:scale-95">
                Start Timed Mock Exam
                <Icon name="rocket_launch" className="text-xl" />
              </span>
            </div>
          </Link>
        </div>

        {/* Subject grid */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-on-surface">Practice by Subject</h3>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {exam.subjects.map((subject) => (
              <Link
                key={subject.id}
                href={`/exam?subject=${subject.id}`}
                className="group flex flex-col items-start rounded-xl bg-surface-container-lowest p-4 text-left shadow-sm shadow-blue-900/5 transition-colors hover:bg-blue-50"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-primary transition-transform group-hover:scale-110">
                  <Icon name={subject.icon} />
                </div>
                <span className="text-sm font-semibold text-on-surface">
                  {subject.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Utilities */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Utility icon="history" color="text-secondary" label="Past Questions" />
          <Utility icon="assignment_late" color="text-error" label="Weak Areas Review" />
          <Utility icon="download" color="text-tertiary" label="Download for Offline" />
        </section>

        {/* Recent performance */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-on-surface">Recent Performance</h3>
            <Link href="/parent" className="text-xs font-bold uppercase tracking-widest text-primary">
              View All
            </Link>
          </div>
          <div className="overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm shadow-blue-900/5">
            <RecentRow
              grade="A+"
              title="Mathematics Section A"
              meta="Completed 2 hours ago • 28/30 Correct"
              highlight
            />
            <RecentRow
              grade="B"
              title="English Comprehension"
              meta="Completed Yesterday • 22/30 Correct"
            />
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}

function Utility({ icon, color, label }: { icon: string; color: string; label: string }) {
  return (
    <Link
      href="/exam"
      className="flex items-center gap-3 rounded-xl bg-surface-container-low p-4 text-on-surface shadow-sm shadow-blue-900/5 transition-colors hover:bg-surface-container"
    >
      <span className={color}>
        <Icon name={icon} />
      </span>
      <span className="text-sm font-semibold">{label}</span>
    </Link>
  );
}

function RecentRow({
  grade,
  title,
  meta,
  highlight,
}: {
  grade: string;
  title: string;
  meta: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={
        "flex items-center gap-4 p-4 " +
        (highlight ? "border-l-4 border-primary bg-primary/5" : "")
      }
    >
      <div
        className={
          "flex h-12 w-12 items-center justify-center rounded-lg font-bold shadow-sm " +
          (highlight ? "bg-white text-primary" : "bg-surface text-on-surface-variant")
        }
      >
        {grade}
      </div>
      <div className="flex-1">
        <p className="text-sm font-bold text-on-surface">{title}</p>
        <p className="text-xs text-on-surface-variant">{meta}</p>
      </div>
      <Icon name="chevron_right" className={highlight ? "text-primary" : "text-on-surface-variant"} />
    </div>
  );
}
