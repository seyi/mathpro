"use client";

import Link from "next/link";
import { Icon } from "./Icon";

interface TopBarProps {
  /** Two-letter initials shown in the avatar bubble. */
  initials?: string;
  /** When true, shows the animated sync indicator on the right. */
  showSync?: boolean;
}

export function TopBar({ initials = "ME", showSync = true }: TopBarProps) {
  return (
    <header className="fixed top-0 left-0 z-50 flex w-full items-center justify-between bg-[#f6faff]/80 px-6 py-4 shadow-sm shadow-blue-900/5 backdrop-blur-md">
      <Link href="/dashboard" className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-primary-container text-sm font-bold text-white shadow-sm">
          {initials}
        </div>
        <span className="text-xl font-extrabold tracking-tight text-[#1A56DB]">
          CommonPrep NG
        </span>
      </Link>
      {showSync && (
        <div className="flex items-center gap-2 text-[#1A56DB]">
          <Icon name="sync" className="animate-pulse" />
        </div>
      )}
    </header>
  );
}
