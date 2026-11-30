"use client";

import { useState, type ReactNode } from "react";
import {
  Award01Icon,
  Briefcase01Icon,
  Certificate01Icon,
  GraduationScrollIcon,
  Rocket01Icon,
  SourceCodeIcon,
} from "@hugeicons/core-free-icons";
import BranchedMenu, { type BranchedMenuItem } from "@/components/BranchedMenu";

const headingIcons: Record<string, BranchedMenuItem["icon"]> = {
  Skills: SourceCodeIcon,
  Projects: Rocket01Icon,
  Experience: Briefcase01Icon,
  Achievements: Award01Icon,
  Education: GraduationScrollIcon,
  Certifications: Certificate01Icon,
};

export function BackgroundExplorer({
  items,
  panels,
  defaultActive,
}: {
  items: BranchedMenuItem[];
  panels: Record<string, ReactNode>;
  defaultActive: string;
}) {
  const [active, setActive] = useState(defaultActive);
  const iconItems = items.map((item) => ({
    ...item,
    icon: headingIcons[item.label],
  }));

  return (
    <div className="mt-10 grid gap-8 md:grid-cols-[20rem_minmax(0,1fr)]">
      <div className="md:sticky md:top-8 md:self-start">
        <BranchedMenu
          items={iconItems}
          defaultOpen={[0]}
          defaultActive={defaultActive}
          onSelect={(value) => setActive(value)}
          color="#171717"
          accentColor="#000000"
          lineColor="rgba(0, 0, 0, 0.2)"
          width={320}
          fontSize={14}
        />
      </div>
      <div key={active} className="min-w-0">
        {panels[active]}
      </div>
    </div>
  );
}
