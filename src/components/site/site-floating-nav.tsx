"use client";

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

// A round bar at the top middle of the first screen; scrolls away with it.
export function SiteFloatingNav() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-4 z-20 flex justify-center md:top-6">
      <div className="pointer-events-auto relative origin-top scale-[0.75] rounded-full p-[3px] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.35)] md:scale-90">
        <LiquidMetal
          className="rounded-full"
          colorBack="#aaaaac"
          colorTint="#ffffff"
          speed={0.4}
          repetition={4}
          distortion={0.15}
        />
        <FloatingNav
          items={items}
          className="relative z-10"
          navClassName="rounded-full py-3"
        />
      </div>
    </div>
  );
}
