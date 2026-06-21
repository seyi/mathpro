"use client";

import { useRouter } from "next/navigation";
import { TopBar } from "@/components/TopBar";
import { BottomNav } from "@/components/BottomNav";
import { Icon } from "@/components/Icon";
import { ExamSwitcher } from "@/components/ExamSwitcher";
import { useApp } from "@/lib/app-context";

export default function SettingsPage() {
  const router = useRouter();
  const { user, logout } = useApp();
  const initials = (user?.name ?? "ME").slice(0, 2).toUpperCase();

  function handleLogout() {
    logout();
    router.push("/login");
  }

  return (
    <div className="min-h-screen bg-background pb-32 text-on-background">
      <TopBar initials={initials} showSync={false} />

      <main className="mx-auto max-w-2xl space-y-8 px-6 pt-24">
        <h1 className="text-3xl font-bold tracking-tight text-on-surface">Settings</h1>

        {/* Profile */}
        <section className="flex items-center gap-4 rounded-2xl bg-surface-container-lowest p-6 shadow-sm shadow-blue-900/5">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-container text-xl font-bold text-white">
            {initials}
          </div>
          <div>
            <p className="text-lg font-bold text-on-surface">{user?.name ?? "Student"}</p>
            <p className="text-sm text-on-surface-variant">{user?.email ?? "student@example.ng"}</p>
          </div>
        </section>

        {/* Active exam */}
        <section className="space-y-3 rounded-2xl bg-surface-container-lowest p-6 shadow-sm shadow-blue-900/5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-on-surface">Active Exam</h3>
              <p className="text-sm text-on-surface-variant">
                Switch which entrance exam you&apos;re preparing for.
              </p>
            </div>
            <ExamSwitcher />
          </div>
        </section>

        {/* Preference rows */}
        <section className="divide-y divide-surface-container-high overflow-hidden rounded-2xl bg-surface-container-lowest shadow-sm shadow-blue-900/5">
          <Row icon="notifications" label="Study Reminders" value="Daily at 4:00 PM" />
          <Row icon="dark_mode" label="Appearance" value="Light" />
          <Row icon="download" label="Offline Downloads" value="Wi-Fi only" />
          <Row icon="supervisor_account" label="Parent Linked" value="Yes" />
        </section>

        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-error-container/40 py-4 font-bold text-error transition-colors hover:bg-error-container active:scale-[0.98]"
        >
          <Icon name="logout" />
          Log Out
        </button>
      </main>

      <BottomNav />
    </div>
  );
}

function Row({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 p-5">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-primary">
        <Icon name={icon} />
      </div>
      <span className="flex-1 font-semibold text-on-surface">{label}</span>
      <span className="text-sm text-on-surface-variant">{value}</span>
      <Icon name="chevron_right" className="text-outline" />
    </div>
  );
}
