"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import FolderFloat from "@/components/FolderFloat";
import { featuredProjects, moreProjects, projectLinks } from "@/lib/site-data";

const allProjects = [...featuredProjects, ...moreProjects];

export function FloatingFolder() {
  const router = useRouter();
  const pathname = usePathname();
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const goToProjects = (e: MouseEvent<HTMLDivElement>) => {
    if (desktop) return;
    e.stopPropagation();
    e.preventDefault();
    router.push("/background");
  };

  const openLink = (url: string) => {
    if (url.startsWith("/")) router.push(url);
    else window.open(url, "_blank", "noopener,noreferrer");
  };

  if (pathname === "/background") return null;

  return (
    <div
      onClickCapture={goToProjects}
      className="fixed right-4 bottom-6 z-50 origin-bottom-right scale-[0.3] md:right-12 md:scale-100"
    >
      <div>
        <FolderFloat
          items={allProjects.map((project) => ({
            label: project.title,
            value: projectLinks[project.title] ?? "/background",
          }))}
          onSelect={openLink}
          label="My work"
          sublabel={`${allProjects.length} projects`}
          trigger={desktop ? "hover" : "click"}
          spread={130}
          folderColor="#171717"
          frontColor="#262626"
        />
      </div>
    </div>
  );
}
