import React from "react";
import { IconBrandGithubFilled } from "@tabler/icons-react";
import { MacbookScroll } from "@/components/ui/macbook-scroll";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import { ContainerTextFlip } from "@/components/ui/container-text-flip";
import Lanyard from "@/components/Lanyard";
// Card version of the photo: head moved down so the clip does not cover it.
import lanyardImage from "@/img/ID/Lanyardimage-card.jpg";
import { profile } from "@/lib/site-data";
import { SiteFloatingNav } from "@/components/site/site-floating-nav";

// Hidden for now. Set to true to bring the MacBook back.
const SHOW_MACBOOK = false;

export default function MacbookScrollDemo() {
  return (
    <div
      className={`relative w-full overflow-hidden bg-[#f5f4f3] ${SHOW_MACBOOK ? "" : "h-svh"}`}
    >
      <div className="pointer-events-auto absolute inset-0 z-0 flex items-center justify-center">
        <TextHoverEffect text="devjosh" />
      </div>

      {!SHOW_MACBOOK && (
        <div className="absolute inset-0 z-10">
          <Lanyard frontImage={lanyardImage.src} backImage="/card-back.png" size={0.35} />
        </div>
      )}

      <SiteFloatingNav />

      {SHOW_MACBOOK && (
      <div className="relative z-10">
        <MacbookScroll
          title={<span className="sr-only">devjosh</span>}
          badge={
            <a href={profile.github} target="_blank" rel="noreferrer">
              <IconBrandGithubFilled className="h-10 w-10 -rotate-12 transform text-black" />
            </a>
          }
          screenContent={
            <div className="flex h-full w-full items-start justify-start bg-gradient-to-br from-neutral-900 via-black to-neutral-800 p-4 md:p-6">
              <ContainerTextFlip
                words={["Software engr.", "Full-stack dev", "AI prompt engr."]}
                className="px-1.5 pt-0.5 pb-0.5 text-[7px] font-bold text-white [background:linear-gradient(to_bottom,#262626,#171717)] shadow-[inset_0_-1px_#000,inset_0_0_0_1px_#3f3f46,_0_1px_2px_#00000080] md:text-[9px]"
                textClassName="font-mono"
              />
            </div>
          }
          showGradient={false}
        />
      </div>
      )}
    </div>
  );
}
