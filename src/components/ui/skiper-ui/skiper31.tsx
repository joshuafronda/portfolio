"use client";

import ReactLenis from "lenis/react";
import React from "react";
import {
  SiConvex,
  SiCss,
  SiDjango,
  SiFirebase,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiUbuntu,
  SiVite,
  SiWindsurf,
  SiWordpress,
  SiCursor,
} from "react-icons/si";
import { TbBrandVisualStudio } from "react-icons/tb";
import { Orbit } from "lucide-react";

type TechIcon = React.ComponentType<{ className?: string }>;

const techIcons: TechIcon[] = [
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiVite,
  SiPython,
  SiDjango,
  SiPhp,
  SiWordpress,
  SiNginx,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiGit,
  SiUbuntu,
  SiFirebase,
  SiWindsurf,
  Orbit,
  SiCursor,
  TbBrandVisualStudio,
  SiNextdotjs,
  SiConvex,
];

// Static display of the tech stack (no scroll animation). ReactLenis stays:
// it provides the smooth scrolling for the whole page.
const Skiper31 = () => {
  return (
    <ReactLenis root>
      <main className="w-full bg-white">
        <div className="relative box-border flex flex-col items-center justify-center gap-6 overflow-hidden bg-[#f5f4f3] px-[2vw] py-24 md:gap-10">
          <p className="font-geist flex flex-wrap items-center justify-center gap-2 px-4 text-center text-lg font-medium tracking-tight text-black sm:gap-3 sm:text-2xl">
            <Bracket className="h-8 shrink-0 text-black sm:h-12" />
            <span className="font-geist font-medium">
              integrate with my fav tech stack
            </span>
            <Bracket className="h-8 shrink-0 scale-x-[-1] text-black sm:h-12" />
          </p>
          <ul
            aria-label="Tech stack"
            className="flex w-full max-w-5xl flex-wrap justify-center gap-1.5 text-black sm:gap-2"
          >
            {techIcons.map((Icon, index) => (
              <li
                key={index}
                className="inline-flex size-8 items-center justify-center sm:size-12 md:size-16"
              >
                <Icon className="size-full" />
              </li>
            ))}
          </ul>
        </div>
      </main>
    </ReactLenis>
  );
};

export { Skiper31 };

const Bracket = ({ className }: { className: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 27 78"
      className={className}
    >
      <path
        fill="#000"
        d="M26.52 77.21h-5.75c-6.83 0-12.38-5.56-12.38-12.38V48.38C8.39 43.76 4.63 40 .01 40v-4c4.62 0 8.38-3.76 8.38-8.38V12.4C8.38 5.56 13.94 0 20.77 0h5.75v4h-5.75c-4.62 0-8.38 3.76-8.38 8.38V27.6c0 4.34-2.25 8.17-5.64 10.38 3.39 2.21 5.64 6.04 5.64 10.38v16.45c0 4.62 3.76 8.38 8.38 8.38h5.75v4.02Z"
      ></path>
    </svg>
  );
};

/**
 * Skiper 31 ScrollAnimation_002 — React + framer motion + lenis
 *
 * License & Usage:
 * - Free to use and modify in both personal and commercial projects.
 * - Attribution to Skiper UI is required when using the free version.
 * - No attribution required with Skiper UI Pro.
 *
 * Feedback and contributions are welcome.
 *
 * Author: @gurvinder-singh02
 * Website: https://gxuri.me
 * Twitter: https://x.com/Gur__vi
 */
