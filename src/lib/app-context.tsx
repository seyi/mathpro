"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_EXAM_ID, type ExamId } from "./exams";

export interface SimUser {
  name: string;
  email: string;
}

interface AppState {
  user: SimUser | null;
  examId: ExamId;
  ready: boolean;
  login: (user: SimUser) => void;
  logout: () => void;
  setExamId: (id: ExamId) => void;
}

const STORAGE_KEY = "commonprep.state.v1";

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SimUser | null>(null);
  const [examId, setExamIdState] = useState<ExamId>(DEFAULT_EXAM_ID);
  const [ready, setReady] = useState(false);

  // Hydrate from localStorage once on mount. We intentionally start from the
  // SSR-safe defaults and update after mount to avoid a hydration mismatch, so
  // the post-mount setState here is expected (rule disabled for this block).
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { user?: SimUser; examId?: ExamId };
        if (parsed.user) setUser(parsed.user);
        if (parsed.examId) setExamIdState(parsed.examId);
      }
    } catch {
      // ignore malformed storage
    }
    setReady(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Persist on change.
  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ user, examId }));
  }, [user, examId, ready]);

  const value: AppState = {
    user,
    examId,
    ready,
    login: (u) => setUser(u),
    logout: () => setUser(null),
    setExamId: (id) => setExamIdState(id),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within an AppProvider");
  return ctx;
}
