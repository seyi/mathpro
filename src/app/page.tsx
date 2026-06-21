"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/app-context";

export default function Home() {
  const router = useRouter();
  const { user, ready } = useApp();

  useEffect(() => {
    if (!ready) return;
    router.replace(user ? "/dashboard" : "/register");
  }, [ready, user, router]);

  return (
    <div className="bg-mesh-pattern flex min-h-screen flex-col items-center justify-center gap-4">
      <div className="flex h-16 w-16 animate-pulse items-center justify-center rounded-2xl bg-primary-container">
        <span className="material-symbols-outlined filled text-3xl text-white">school</span>
      </div>
      <p className="text-sm font-semibold uppercase tracking-widest text-outline">
        CommonPrep NG
      </p>
    </div>
  );
}
