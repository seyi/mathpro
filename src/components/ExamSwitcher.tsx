"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import { clsx } from "@/lib/clsx";
import { EXAMS } from "@/lib/exams";
import { useApp } from "@/lib/app-context";

/** Dropdown that switches the active exam (Common Entrance / Command / ISL). */
export function ExamSwitcher() {
  const { examId, setExamId } = useApp();
  const [open, setOpen] = useState(false);
  const current = EXAMS.find((e) => e.id === examId) ?? EXAMS[0];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-on-surface shadow-sm shadow-blue-900/5 transition-colors hover:bg-blue-50"
      >
        <Icon name="workspace_premium" className="text-base text-primary" />
        {current.shortName}
        <Icon
          name="expand_more"
          className={clsx("text-base text-outline transition-transform", open && "rotate-180")}
        />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-50 mt-2 w-72 overflow-hidden rounded-2xl bg-surface-container-lowest p-2 shadow-[0_24px_48px_rgba(26,86,219,0.12)]">
            <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-outline">
              Choose your exam
            </p>
            {EXAMS.map((exam) => {
              const active = exam.id === examId;
              return (
                <button
                  key={exam.id}
                  onClick={() => {
                    setExamId(exam.id);
                    setOpen(false);
                  }}
                  className={clsx(
                    "flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition-colors",
                    active ? "bg-primary/5" : "hover:bg-surface-container-low"
                  )}
                >
                  <Icon
                    name={active ? "radio_button_checked" : "radio_button_unchecked"}
                    className={clsx("mt-0.5 text-lg", active ? "text-primary" : "text-outline")}
                  />
                  <span className="flex-1">
                    <span className="flex items-center gap-2">
                      <span className="text-sm font-bold text-on-surface">
                        {exam.shortName}
                      </span>
                      {!exam.available && (
                        <span className="rounded bg-surface-container-high px-1.5 text-[9px] font-bold uppercase tracking-wide text-outline">
                          Beta
                        </span>
                      )}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-on-surface-variant">
                      {exam.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
