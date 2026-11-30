"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export default function HeroScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden bg-[#f5f4f3]">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl font-semibold text-black">
              Full-stack development, <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">
                delivered end to end
              </span>
            </h1>
          </>
        }
      >
        <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#0d1117]">
          <p className="font-mono text-sm uppercase tracking-[0.3em] text-white/40">
            Card content placeholder
          </p>
        </div>
      </ContainerScroll>
    </div>
  );
}
