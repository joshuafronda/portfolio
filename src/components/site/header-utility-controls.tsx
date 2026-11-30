"use client";

import { Fragment } from "react";
import { Globe, Search, ShoppingBag, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface UtilityAction {
  icon: LucideIcon;
  label: string;
  /** hide this control first when space runs out on very small screens */
  collapsible?: boolean;
}

const utilityActions: UtilityAction[] = [
  { icon: Search, label: "Search" },
  { icon: Globe, label: "Region" },
  { icon: User, label: "Account" },
  { icon: ShoppingBag, label: "Bag", collapsible: true },
];

export function UtilityControls({ className }: { className?: string }) {
  return (
    <div
      role="group"
      aria-label="Utility controls"
      className={cn(
        "flex items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.06] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_8px_24px_-12px_rgba(0,0,0,0.85)] backdrop-blur-sm",
        className,
      )}
    >
      {utilityActions.map(({ icon: Icon, label, collapsible }, i) => (
        <Fragment key={label}>
          <button
            type="button"
            aria-label={label}
            title={label}
            className={cn(
              "group flex size-10 shrink-0 items-center justify-center rounded-full text-white/55 outline-none transition-colors duration-200",
              "hover:bg-white/10 hover:text-white",
              "active:bg-white/15 active:text-white",
              "focus-visible:bg-white/10 focus-visible:text-white focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
              collapsible && "max-[380px]:hidden",
            )}
          >
            <Icon
              className="size-4 transition-transform duration-200 group-active:scale-90"
              strokeWidth={1.75}
            />
          </button>
          {i < utilityActions.length - 1 && (
            <span
              aria-hidden="true"
              className={cn(
                "h-4 w-px shrink-0 bg-white/10",
                utilityActions[i + 1]?.collapsible && "max-[380px]:hidden",
              )}
            />
          )}
        </Fragment>
      ))}
    </div>
  );
}
