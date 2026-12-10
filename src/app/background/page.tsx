import Link from "next/link";
import type { ReactNode } from "react";
import { BackgroundExplorer } from "@/components/background-explorer";
import type { BranchedMenuItem } from "@/components/BranchedMenu";
import MagicBento, { type BentoCardData } from "@/components/MagicBento";
import { projectImages } from "@/lib/project-images";
import huaweiReward from "@/img/Huawei/Huawei_Reward.jpeg";
import speaker from "@/img/Speakers/Speaker1.jpeg";
import {
  achievements,
  certifications,
  education,
  experience,
  featuredProjects,
  moreProjects,
  projectPdfs,
  projectSites,
  skillGroups,
} from "@/lib/site-data";

const achievementImages = [huaweiReward, speaker];

const skillCards: BentoCardData[] = skillGroups.map((group) => ({
  label: `${group.items.length} skills`,
  title: group.title,
  tags: group.items,
}));

const projectCards: BentoCardData[] = [
  ...featuredProjects.map((project) => ({
    label: "Client work",
    title: project.title,
    description: project.description,
    tags: project.tags,
    image: projectImages[project.title],
    site: projectSites[project.title],
    pdf: projectPdfs[project.title],
  })),
  ...moreProjects.map((project) => ({
    label: "Web development",
    title: project.title,
    description: project.description,
    tags: project.tags,
    image: projectImages[project.title],
    site: projectSites[project.title],
    pdf: projectPdfs[project.title],
  })),
];

const experienceCards: BentoCardData[] = experience.map((job) => ({
  label: job.period,
  title: job.role,
  description: job.org,
  points: job.points,
}));

const achievementCards: BentoCardData[] = achievements.map((item, index) => ({
  image: achievementImages[index],
  label: `${item.kicker} / ${item.badge}`,
  title: item.title,
  description: item.description,
  tags: item.stats.map((stat) => `${stat.label}: ${stat.value}`),
}));

function RuledList({
  items,
}: {
  items: { title: string; sub: string; right: string }[];
}) {
  return (
    <ul className="divide-y divide-black/15 text-sm">
      {items.map((item) => (
        <li
          key={item.title}
          className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-4"
        >
          <div>
            <p className="text-base font-semibold">{item.title}</p>
            <p className="text-black/60">{item.sub}</p>
          </div>
          <p className="text-black/60">{item.right}</p>
        </li>
      ))}
    </ul>
  );
}

const groups: { name: string; prefix: string; cards: BentoCardData[] }[] = [
  { name: "Skills", prefix: "skills", cards: skillCards },
  { name: "Projects", prefix: "projects", cards: projectCards },
  { name: "Experience", prefix: "experience", cards: experienceCards },
  { name: "Achievements", prefix: "achievements", cards: achievementCards },
];

const menuItems: BranchedMenuItem[] = [
  ...groups.map((group) => ({
    label: group.name,
    children: group.cards.map((card, index) => ({
      value: `${group.prefix}-${index}`,
      label: card.title ?? "",
    })),
  })),
  { label: "Education", value: "education" },
  { label: "Certifications", value: "certifications" },
];

const panels: Record<string, ReactNode> = {
  education: (
    <RuledList
      items={education.map((item) => ({
        title: item.title,
        sub: item.note,
        right: item.period,
      }))}
    />
  ),
  certifications: (
    <RuledList
      items={certifications.map((item) => ({
        title: item.title,
        sub: item.issuer,
        right: item.date,
      }))}
    />
  ),
};

for (const group of groups) {
  group.cards.forEach((card, index) => {
    panels[`${group.prefix}-${index}`] = (
      <MagicBento cards={[card]} layout="bento" />
    );
  });
}

export default function BackgroundPage() {
  return (
    <main className="min-h-screen w-full bg-[#f5f4f3] px-5 py-8 text-black md:px-12 md:py-14">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="text-sm text-black/60 underline-offset-4 hover:text-black hover:underline"
        >
          Back
        </Link>

        <h1 className="mt-8 text-4xl font-bold tracking-tight md:text-6xl">
          Background
        </h1>

        <BackgroundExplorer
          items={menuItems}
          panels={panels}
          defaultActive="skills-0"
        />
      </div>
    </main>
  );
}
