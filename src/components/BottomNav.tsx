"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icon";
import { clsx } from "@/lib/clsx";

const ITEMS = [
  { href: "/dashboard", label: "Learn", icon: "school" },
  { href: "/exam", label: "Exams", icon: "assignment" },
  { href: "/parent", label: "Progress", icon: "analytics" },
  { href: "/settings", label: "Settings", icon: "settings" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around rounded-t-2xl bg-[#f6faff]/80 px-4 pb-6 pt-3 backdrop-blur-md shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
      {ITEMS.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={clsx(
              "relative flex flex-col items-center justify-center transition-colors",
              active
                ? "text-[#1A56DB] after:absolute after:-bottom-1 after:h-1 after:w-1 after:rounded-full after:bg-[#1A56DB] after:content-['']"
                : "text-slate-400 hover:text-[#1A56DB]"
            )}
          >
            <Icon name={item.icon} filled={active} />
            <span className="mt-1 text-[11px] font-semibold uppercase tracking-wider">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
