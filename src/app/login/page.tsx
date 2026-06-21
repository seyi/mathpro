"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icon";
import { useApp } from "@/lib/app-context";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useApp();
  const [identifier, setIdentifier] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Prototype: accept any credentials and start a session.
    const name = identifier.includes("@")
      ? identifier.split("@")[0]
      : identifier || "Emeka";
    login({ name: titleCase(name), email: identifier || "student@example.ng" });
    router.push("/dashboard");
  }

  return (
    <div className="bg-mesh-pattern flex min-h-screen flex-col items-center justify-center p-6">
      {/* Decorative background shapes */}
      <div className="fixed top-[-10%] right-[-5%] -z-10 h-[400px] w-[400px] rounded-full bg-secondary-fixed/20 blur-3xl" />
      <div className="fixed bottom-[-10%] left-[-5%] -z-10 h-[300px] w-[300px] rounded-full bg-primary-fixed/30 blur-3xl" />

      <main className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-10 flex flex-col items-center text-center">
          <div className="mb-4 flex h-20 w-20 -rotate-3 items-center justify-center rounded-3xl bg-primary-container shadow-lg shadow-primary/20 transition-transform duration-300 hover:rotate-0">
            <Icon name="school" filled className="text-5xl text-white" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-primary-container">
            CommonPrep
          </h1>
        </div>

        {/* Login card */}
        <div className="relative overflow-hidden rounded-3xl bg-surface-container-lowest p-8 shadow-[0_24px_48px_rgba(26,86,219,0.06)]">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary" />
          <div className="mb-8">
            <h2 className="mb-2 text-3xl font-bold text-on-surface">Welcome Back</h2>
            <p className="leading-relaxed text-on-surface-variant">
              Ready to ace your Common Entrance exams? Let&apos;s pick up where you
              left off.
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label
                className="ml-1 text-sm font-semibold text-on-surface-variant"
                htmlFor="username"
              >
                Email or Student ID
              </label>
              <div className="group relative">
                <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400 transition-colors group-focus-within:text-primary">
                  <Icon name="person" className="text-[20px]" />
                </div>
                <input
                  id="username"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="e.g. CP-2024-8821"
                  className="w-full rounded-2xl border-none bg-surface-container-low py-4 pl-12 pr-4 font-medium text-on-surface transition-all placeholder:text-slate-400 focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <label
                  className="text-sm font-semibold text-on-surface-variant"
                  htmlFor="password"
                >
                  Password
                </label>
                <Link
                  href="#"
                  className="text-sm font-bold text-secondary transition-colors hover:text-primary"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="group relative">
                <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400 transition-colors group-focus-within:text-primary">
                  <Icon name="lock" className="text-[20px]" />
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full rounded-2xl border-none bg-surface-container-low py-4 pl-12 pr-12 font-medium text-on-surface transition-all placeholder:text-slate-400 focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute inset-y-0 right-4 flex items-center text-slate-400 transition-colors hover:text-on-surface"
                >
                  <Icon
                    name={showPassword ? "visibility_off" : "visibility"}
                    className="text-[20px]"
                  />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-primary-container to-primary py-4 font-bold text-white shadow-xl shadow-primary/20 transition-all hover:shadow-2xl hover:shadow-primary/30 active:scale-[0.98]"
            >
              Log In
              <Icon name="arrow_forward" className="text-[20px]" />
            </button>
          </form>
        </div>

        <div className="mt-8 text-center">
          <p className="font-medium text-on-surface-variant">
            Don&apos;t have an account?
            <Link
              href="/register"
              className="ml-1 font-bold text-primary-container underline-offset-4 hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>

        <div className="mt-12 flex flex-col items-center opacity-40 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0">
          <div className="mb-2 flex items-center gap-3">
            <div className="h-4 w-6 rounded-sm bg-emerald-600" />
            <div className="h-4 w-6 rounded-sm border bg-white" />
            <div className="h-4 w-6 rounded-sm bg-emerald-600" />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Authorized Educational Partner
          </p>
        </div>
      </main>
    </div>
  );
}

function titleCase(s: string) {
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}
