"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icon";
import { useApp } from "@/lib/app-context";

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    login({
      name: name || "New Student",
      email: email || "student@example.ng",
    });
    router.push("/dashboard");
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 z-50 flex h-16 w-full items-center justify-between bg-[#f6faff]/80 px-6 shadow-[0_4px_20px_rgba(26,86,219,0.04)] backdrop-blur-md">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-extrabold tracking-tight text-[#1A56DB]">
            CommonPrep
          </span>
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          <a className="font-medium text-slate-500 transition-colors hover:text-[#1A56DB]" href="#">
            How it works
          </a>
          <a className="font-medium text-slate-500 transition-colors hover:text-[#1A56DB]" href="#">
            Pricing
          </a>
          <Link
            href="/login"
            className="rounded-xl bg-blue-50 px-5 py-2 font-bold text-[#1A56DB] transition-colors hover:bg-blue-100"
          >
            Log In
          </Link>
        </div>
        <div className="md:hidden">
          <Icon name="menu" className="text-[#1A56DB]" />
        </div>
      </header>

      <main className="flex flex-grow flex-col items-stretch pt-16 md:flex-row">
        {/* Visual section */}
        <section className="relative hidden w-5/12 flex-col justify-center overflow-hidden bg-primary px-16 text-on-primary lg:flex">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-tertiary-container opacity-90" />
          <div className="relative z-10">
            <div className="mb-8 h-1 w-16 rounded-full bg-on-tertiary-container" />
            <h2 className="mb-6 text-5xl font-extrabold leading-tight tracking-tight">
              Master the Common Entrance with Confidence.
            </h2>
            <p className="mb-12 max-w-md text-xl font-medium text-on-primary-container opacity-90">
              Join thousands of Nigerian students building a brighter future
              through interactive learning and smart practice.
            </p>
            <div className="flex flex-col gap-6">
              <Feature
                icon="auto_awesome"
                title="Adaptive Learning"
                sub="Questions that grow with you."
              />
              <Feature
                icon="analytics"
                title="Deep Insights"
                sub="Track progress in real-time."
              />
            </div>
          </div>
        </section>

        {/* Form canvas */}
        <section className="flex flex-grow items-center justify-center bg-surface p-6 md:p-12 lg:p-24">
          <div className="w-full max-w-md">
            <div className="mb-10">
              <span className="mb-4 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#1A56DB]">
                Nigeria&apos;s #1 Exam Prep
              </span>
              <h1 className="mb-3 text-4xl font-extrabold leading-tight tracking-tight text-on-surface">
                Join the Study Squad!
              </h1>
              <p className="font-medium text-on-surface-variant">
                Start your journey to academic excellence today.
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <Field
                id="name"
                label="Full Name"
                icon="person"
                placeholder="Abebi Okoro"
                value={name}
                onChange={setName}
              />
              <Field
                id="email"
                label="Email Address"
                icon="mail"
                type="email"
                placeholder="student@example.ng"
                value={email}
                onChange={setEmail}
              />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Field id="password" label="Create Password" icon="lock" type="password" placeholder="••••••••" />
                <Field
                  id="confirm_password"
                  label="Confirm Password"
                  icon="shield"
                  type="password"
                  placeholder="••••••••"
                />
              </div>
              <Field
                id="parent_email"
                label="Parent's Email"
                icon="supervisor_account"
                type="email"
                placeholder="mom_or_dad@provider.com"
                optional
              />

              <button
                type="submit"
                className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#1A56DB] to-[#003fb1] py-4 font-bold text-white shadow-[0_10px_25px_-5px_rgba(26,86,219,0.3)] transition-all active:scale-[0.98]"
              >
                Create Account
                <Icon name="arrow_forward" className="transition-transform group-hover:translate-x-1" />
              </button>

              <p className="mt-6 px-4 text-center text-[12px] leading-relaxed text-slate-400">
                By clicking &quot;Create Account&quot;, you agree to our{" "}
                <a className="font-semibold text-[#1A56DB] hover:underline" href="#">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a className="font-semibold text-[#1A56DB] hover:underline" href="#">
                  Privacy Policy
                </a>
                .
              </p>
            </form>

            <div className="mt-10 flex flex-col items-center gap-4 border-t border-slate-100 pt-8">
              <p className="font-medium text-on-surface-variant">
                Already have an account?
              </p>
              <Link
                href="/login"
                className="flex items-center gap-2 rounded-xl bg-surface-container-high px-8 py-3 font-bold text-[#1A56DB] transition-colors hover:bg-blue-100"
              >
                Log In
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function Feature({ icon, title, sub }: { icon: string; title: string; sub: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 backdrop-blur-md">
        <Icon name={icon} className="text-white" />
      </div>
      <div>
        <p className="font-bold">{title}</p>
        <p className="text-sm opacity-70">{sub}</p>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  icon,
  type = "text",
  placeholder,
  optional,
  value,
  onChange,
}: {
  id: string;
  label: string;
  icon: string;
  type?: string;
  placeholder?: string;
  optional?: boolean;
  value?: string;
  onChange?: (v: string) => void;
}) {
  return (
    <div className="group">
      <div className="mb-2 ml-1 flex justify-between">
        <label
          className="block text-xs font-bold uppercase tracking-wider text-slate-500"
          htmlFor={id}
        >
          {label}
        </label>
        {optional && (
          <span className="rounded bg-blue-50 px-1.5 text-[10px] font-bold uppercase tracking-widest text-blue-500">
            Optional
          </span>
        )}
      </div>
      <div className="relative">
        <Icon
          name={icon}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#1A56DB]"
        />
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange ? (e) => onChange(e.target.value) : undefined}
          className="w-full rounded-xl border-none bg-surface-container-low py-3.5 pl-12 pr-4 font-medium text-on-surface transition-all placeholder:text-slate-400 focus:bg-surface-container-lowest focus:ring-2 focus:ring-blue-400"
        />
      </div>
    </div>
  );
}
