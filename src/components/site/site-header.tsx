"use client";

import { Menu } from "lucide-react";

import { UtilityControls } from "@/components/site/header-utility-controls";

export const SITE_HEADER_HEIGHT = "4rem";

export function SiteHeader() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-black/95 backdrop-blur"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div
        className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-18 sm:px-6 lg:px-8"
        style={{
          paddingLeft: "max(1rem, env(safe-area-inset-left))",
          paddingRight: "max(1rem, env(safe-area-inset-right))",
        }}
      >
        <button
          type="button"
          aria-label="Open menu"
          title="Menu"
          className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70 outline-none transition-colors duration-200 hover:bg-white/10 hover:text-white active:bg-white/15 active:text-white focus-visible:bg-white/10 focus-visible:text-white focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <Menu className="size-4" strokeWidth={1.75} />
        </button>

        <a
          href="#top"
          className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center whitespace-nowrap text-white outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <span className="hidden text-[0.7rem] font-medium tracking-[0.35em] uppercase sm:inline">
            Devjoshua
          </span>
          <span className="text-xs font-semibold tracking-[0.2em] uppercase sm:hidden">
            DJ
          </span>
        </a>

        <UtilityControls className="shrink-0" />
      </div>
    </header>
  );
}
