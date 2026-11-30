"use client";

import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { SiGithub } from "react-icons/si";

import { FloatingNav, type NavItem } from "@/components/ui/floating-nav";
import { LiquidMetal } from "@/components/ui/liquid-metal";
import { profile } from "@/lib/site-data";

const items: NavItem[] = [
  { title: "Email", icon: Mail, href: `mailto:${profile.email}` },
  { title: "LinkedIn", icon: FaLinkedin, href: profile.linkedin },
  { title: "GitHub", icon: SiGithub, href: profile.github },
];

export function SiteFloatingNav() {
  const pathname = usePathname();
  if (pathname === "/background") return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center">
      <div className="pointer-events-auto relative origin-bottom scale-[0.75] rounded-2xl p-[3px] md:scale-100 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.35)]">
        <LiquidMetal
          className="rounded-2xl"
          colorBack="#aaaaac"
          colorTint="#ffffff"
          speed={0.4}
          repetition={4}
          distortion={0.15}
        />
        <FloatingNav items={items} className="relative z-10" />
      </div>
    </div>
  );
}
