"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { projectImages } from "@/lib/project-images";
import {
  featuredProjects,
  moreProjects,
  projectPdfs,
  projectSites,
} from "@/lib/site-data";

type Project = {
  uid: string;
  title: string;
  category: string;
  description: string;
  tags: readonly string[];
  image?: StaticImageData;
  site?: string;
  pdf?: string;
};

function toProject(
  project: (typeof featuredProjects)[number] | (typeof moreProjects)[number],
  category: string,
  index: number
): Project {
  return {
    uid: String(index),
    title: project.title,
    category,
    description: project.description,
    tags: project.tags,
    image: projectImages[project.title],
    site: projectSites[project.title],
    pdf: projectPdfs[project.title],
  };
}

const projects: Project[] = [
  ...featuredProjects.map((p) => ({ p, category: "Client work" })),
  ...moreProjects.map((p) => ({ p, category: "Web development" })),
].map(({ p, category }, index) => toProject(p, category, index));

function LinkButton({
  href,
  primary,
  children,
}: {
  href: string;
  primary?: boolean;
  children: React.ReactNode;
}) {
  const look = primary
    ? "bg-black text-white hover:bg-black/80"
    : "bg-black/5 text-black hover:bg-black/10";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${look}`}
    >
      {children}
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  );
}

function ProjectDialog({
  project,
  id,
  onClose,
}: {
  project: Project;
  id: string;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useOutsideClick(panelRef, onClose);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center p-0 sm:p-6">
      <motion.div
        ref={panelRef}
        layoutId={`card-${project.title}-${id}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`title-${project.uid}-${id}`}
        className="relative flex h-full w-full max-w-2xl flex-col overflow-hidden bg-white sm:h-auto sm:max-h-[90vh] sm:rounded-3xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full bg-white/90 text-black shadow-sm backdrop-blur transition hover:bg-white"
        >
          <X className="size-4" aria-hidden="true" />
        </button>

        {project.image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.05 } }}
          className="relative h-56 w-full shrink-0 overflow-hidden bg-black/5 sm:h-80"
        >
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(max-width: 672px) 100vw, 672px"
            className="object-cover object-top"
          />
        </motion.div>
        )}

        <div className="overflow-y-auto p-6 sm:p-8">
          <p className="font-mono text-xs tracking-widest text-black/40 uppercase">
            {project.category}
          </p>
          <motion.h3
            layoutId={`title-${project.title}-${id}`}
            id={`title-${project.uid}-${id}`}
            className="mt-2 text-2xl font-semibold tracking-tight text-black sm:text-3xl"
          >
            {project.title}
          </motion.h3>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.05 } }}
            transition={{ delay: 0.1 }}
          >
            {project.tags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-black/10 px-3 py-1 text-xs text-black/70"
                >
                  {tag}
                </li>
              ))}
            </ul>
            )}
            <p className="mt-5 text-base/7 text-black/70">{project.description}</p>
            {(project.site || project.pdf) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.site && (
                  <LinkButton href={project.site} primary>
                    Visit site
                  </LinkButton>
                )}
                {project.pdf && <LinkButton href={project.pdf}>Docs PDF</LinkButton>}
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

function ProjectRow({
  project,
  id,
  onOpen,
}: {
  project: Project;
  id: string;
  onOpen: (trigger: HTMLButtonElement) => void;
}) {
  return (
    <li className="border-t border-black/10 last:border-b">
      <motion.button
        type="button"
        layoutId={`card-${project.title}-${id}`}
        onClick={(event) => onOpen(event.currentTarget)}
        className="group grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-4 py-6 text-left md:gap-8 md:py-8"
      >
        <span className="min-w-0">
          <motion.span
            layoutId={`title-${project.title}-${id}`}
            className="block text-2xl font-semibold tracking-tight text-black transition-transform duration-300 group-hover:translate-x-1 md:text-4xl"
          >
            {project.title}
          </motion.span>
          <span className="mt-2 block text-sm text-black/50">
            {[project.category, ...project.tags].join(" · ")}
          </span>
        </span>

        <span className="flex items-center justify-self-end">
          <span className="grid size-10 place-items-center rounded-full border border-black/15 text-black transition-all duration-300 group-hover:rotate-45 group-hover:border-black group-hover:bg-black group-hover:text-white md:size-12">
            <ArrowUpRight className="size-4 md:size-5" aria-hidden="true" />
          </span>
        </span>
      </motion.button>
    </li>
  );
}

export function ProjectList() {
  const [active, setActive] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const id = useId();

  const open = (project: Project, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setActive(project);
  };

  const close = () => {
    setActive(null);
    triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  return (
    <MotionConfig reducedMotion="user">
      {typeof document !== "undefined" &&
        createPortal(
          <>
            <AnimatePresence>
              {active && (
                <motion.div
                  key="backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-sm"
                />
              )}
            </AnimatePresence>
            <AnimatePresence>
              {active && (
                <ProjectDialog
                  key={active.title}
                  project={active}
                  id={id}
                  onClose={close}
                />
              )}
            </AnimatePresence>
          </>,
          document.body
        )}

      <ul id="project-list" className="w-full">
        {projects.map((project) => (
          <ProjectRow
            key={project.title}
            project={project}
            id={id}
            onOpen={(trigger) => open(project, trigger)}
          />
        ))}
      </ul>
    </MotionConfig>
  );
}
