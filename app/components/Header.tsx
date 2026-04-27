"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Search, UserRound } from "lucide-react";
import TeamTideLogo from "@/app/components/TeamTideLogo";

export default function Header() {
  const pathname = usePathname();
  const isDashboardRoute = pathname === "/" || pathname === "/dashboard";

  return (
    <header className="absolute inset-x-0 top-0 z-50 bg-transparent">
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/dashboard" className="group flex items-center gap-3 rounded-full pr-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/46 bg-white/95 shadow-[0_10px_22px_rgba(19,10,70,0.34)]">
            <TeamTideLogo className="h-7 w-7" title="TeamTide" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-bold tracking-tight text-white transition group-hover:text-white/90">
              TeamTide
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/72">
              collaborative event space
            </span>
          </span>
        </Link>

        {!isDashboardRoute ? (
          <Link
            href="/dashboard"
            className="hidden items-center gap-1.5 rounded-full border border-white/34 bg-white/14 px-3 py-1.5 text-xs font-semibold tracking-wide text-white transition hover:bg-white/22 sm:inline-flex"
          >
            <ArrowLeft size={13} strokeWidth={2} aria-hidden="true" />
            Dashboard
          </Link>
        ) : null}

        <label className="relative ml-auto hidden min-w-[220px] flex-1 md:block lg:max-w-xl">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-white/66">
            <Search size={14} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <input
            type="search"
            placeholder="Search ideas, events, people..."
            className="h-10 w-full rounded-full border border-white/30 bg-white/14 pl-9 pr-4 text-sm text-white placeholder:text-white/62 outline-none transition focus:border-[var(--tf-accent)]/75 focus:bg-white/22"
          />
        </label>

        <button
          type="button"
          disabled
          title="Profile coming soon"
          className="ml-1 flex h-10 w-10 items-center justify-center rounded-full border border-white/34 bg-white/14 text-white/78 transition disabled:cursor-not-allowed disabled:opacity-75"
          aria-label="Profile (coming soon)"
        >
          <UserRound size={14} strokeWidth={1.9} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
