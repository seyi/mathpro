"use client";

import { useState } from "react";
import { TopBar } from "@/components/TopBar";
import { BottomNav } from "@/components/BottomNav";
import { Icon } from "@/components/Icon";
import { clsx } from "@/lib/clsx";

const CHILDREN = ["Tobi", "Amara"];

const WEEKLY = [
  { day: "Mon", value: 40 },
  { day: "Tue", value: 65 },
  { day: "Wed", value: 55 },
  { day: "Thu", value: 90 },
  { day: "Fri", value: 75 },
  { day: "Sat", value: 25 },
  { day: "Sun", value: 10 },
];

const SUBJECTS = [
  { name: "Mathematics", score: 92, weak: false },
  { name: "English Language", score: 88, weak: false },
  { name: "General Science", score: 74, weak: false },
  { name: "Social Studies", score: 42, weak: true },
];

export default function ParentDashboardPage() {
  const [child, setChild] = useState(CHILDREN[0]);
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background pb-24 font-body text-on-surface md:pb-0">
      <TopBar initials="PA" />

      <main className="mx-auto max-w-7xl space-y-8 px-6 pt-24 md:pl-24">
        {/* Header + child switcher */}
        <section className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-widest text-secondary/70">
              Performance Overview
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-primary">
              Academic Progress
            </h2>
          </div>
          <div className="relative inline-flex flex-col">
            <span className="mb-1 ml-1 text-[10px] font-bold uppercase tracking-tighter text-outline">
              Showing progress for:
            </span>
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex items-center gap-3 rounded-xl border-l-4 border-secondary bg-surface-container-lowest px-4 py-3 shadow-sm transition-all active:scale-95"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/10">
                <Icon name="person" filled className="text-sm text-secondary" />
              </div>
              <span className="font-bold text-on-surface">{child}</span>
              <Icon name="expand_more" className="text-outline" />
            </button>
            {open && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
                <div className="absolute right-0 top-full z-50 mt-2 w-full overflow-hidden rounded-xl bg-surface-container-lowest p-1 shadow-lg">
                  {CHILDREN.map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setChild(c);
                        setOpen(false);
                      }}
                      className={clsx(
                        "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold transition-colors",
                        c === child ? "bg-primary/5 text-primary" : "hover:bg-surface-container-low"
                      )}
                    >
                      <Icon name="person" className="text-base" />
                      {c}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        {/* KPI grid */}
        <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <Kpi icon="target" iconColor="text-primary" iconBg="bg-primary/5" label="Accuracy" value="85%">
            <div className="mt-2 flex items-center gap-1 text-[10px] font-bold text-emerald-600">
              <Icon name="trending_up" className="text-[12px]" /> +3% this week
            </div>
          </Kpi>
          <Kpi icon="schedule" iconColor="text-secondary" iconBg="bg-secondary/5" label="Time Spent" value="4h 12m">
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-surface-container-highest">
              <div className="h-full rounded-full bg-secondary" style={{ width: "75%" }} />
            </div>
          </Kpi>
          <Kpi icon="local_fire_department" iconColor="text-orange-500" iconBg="bg-orange-50" label="Streak" value="5 days">
            <p className="mt-2 text-[10px] font-medium text-outline">Goal: 7 days</p>
          </Kpi>
          <div className="rounded-xl border-l-4 border-error/30 bg-error-container/20 p-5 shadow-sm">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-error/10">
              <Icon name="warning" className="text-error" />
            </div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-error/80">
              Focus Needed
            </p>
            <h3 className="text-lg font-bold leading-tight text-on-surface">Social Studies</h3>
            <p className="mt-2 cursor-pointer text-[10px] font-bold uppercase text-error hover:underline">
              Review Questions
            </p>
          </div>
        </section>

        {/* Analytics */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Weekly trend */}
          <section className="flex min-h-[400px] flex-col justify-between rounded-2xl bg-surface-container-lowest p-6 shadow-sm lg:col-span-2">
            <div className="mb-8 flex items-center justify-between">
              <h3 className="text-lg font-bold text-on-surface">Weekly Activity Trend</h3>
              <div className="flex gap-2">
                <span className="rounded-full bg-secondary-container px-3 py-1 text-[10px] font-bold uppercase text-white">
                  Learning
                </span>
                <span className="rounded-full bg-surface-container-high px-3 py-1 text-[10px] font-bold uppercase text-outline">
                  Exams
                </span>
              </div>
            </div>
            <div className="relative flex h-64 w-full items-end justify-between px-2">
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-between opacity-20">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="border-t border-outline" />
                ))}
              </div>
              {WEEKLY.map((d) => (
                <div key={d.day} className="group relative flex h-full flex-1 flex-col items-center">
                  <div
                    className="absolute bottom-0 w-full rounded-t-lg bg-gradient-to-t from-primary/10 to-primary/30 transition-all duration-500"
                    style={{ height: `${d.value}%` }}
                  />
                  <div
                    className="absolute h-3 w-3 rounded-full border-2 border-white bg-primary"
                    style={{ bottom: `${d.value}%` }}
                  />
                  <span className="mt-auto pt-4 text-[10px] font-bold uppercase text-outline">
                    {d.day}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Subject breakdown */}
          <section className="rounded-2xl bg-surface-container-lowest p-6 shadow-sm">
            <h3 className="mb-6 text-lg font-bold text-on-surface">Subject Breakdown</h3>
            <div className="space-y-6">
              {SUBJECTS.map((s) => (
                <div key={s.name} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span
                      className={clsx(
                        "font-semibold",
                        s.weak ? "text-on-surface-variant" : "text-on-surface"
                      )}
                    >
                      {s.name}
                    </span>
                    <span className={clsx("font-bold", s.weak ? "text-error" : "text-primary")}>
                      {s.score}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container-highest">
                    <div
                      className={clsx(
                        "h-full rounded-full",
                        s.weak ? "bg-error" : "bg-gradient-to-r from-secondary to-primary"
                      )}
                      style={{ width: `${s.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-xl bg-surface-container-low p-4">
              <p className="text-xs leading-relaxed text-on-surface-variant">
                <span className="font-bold text-secondary">Expert Tip:</span> {child} is
                excelling in logic-based subjects. Dedicate more time to{" "}
                <span className="font-bold">Social Studies</span> memorization this weekend.
              </p>
            </div>
          </section>
        </div>

        {/* Action row */}
        <section className="flex flex-wrap gap-4 pt-4">
          <button className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-transform hover:scale-[1.02] active:scale-95">
            <Icon name="download" className="text-lg" />
            Download Report (PDF)
          </button>
          <button className="flex items-center gap-2 rounded-xl bg-surface-container-high px-6 py-3 font-bold text-on-surface transition-colors hover:bg-surface-container-highest active:scale-95">
            <Icon name="notifications_active" className="text-lg" />
            Set Study Reminders
          </button>
          <button className="ml-auto flex items-center gap-2 rounded-xl border-l-4 border-secondary bg-surface-container-lowest px-6 py-3 font-bold text-secondary shadow-sm transition-colors hover:bg-blue-50 active:scale-95">
            <Icon name="star" filled className="text-lg" />
            Upgrade Plan
          </button>
        </section>
      </main>

      {/* Desktop side rail */}
      <div className="fixed top-0 left-0 hidden h-full w-20 flex-col items-center gap-12 bg-surface-container-low/50 py-24 md:flex">
        <Icon name="home" className="cursor-pointer text-outline transition-colors hover:text-primary" />
        <Icon name="groups" className="cursor-pointer text-outline transition-colors hover:text-primary" />
        <Icon name="insights" filled className="text-primary" />
        <Icon name="history" className="cursor-pointer text-outline transition-colors hover:text-primary" />
      </div>

      <div className="md:hidden">
        <BottomNav />
      </div>
    </div>
  );
}

function Kpi({
  icon,
  iconColor,
  iconBg,
  label,
  value,
  children,
}: {
  icon: string;
  iconColor: string;
  iconBg: string;
  label: string;
  value: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl bg-surface-container-lowest p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className={clsx("mb-4 flex h-10 w-10 items-center justify-center rounded-lg", iconBg)}>
        <Icon name={icon} filled className={iconColor} />
      </div>
      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-outline">{label}</p>
      <h3 className="text-2xl font-bold text-on-surface">{value}</h3>
      {children}
    </div>
  );
}
