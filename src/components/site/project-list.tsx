"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Ellipsis, X } from "lucide-react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import {
  projectGallery,
  projectImages,
  projectBanners,
  projectTeamPhotos,
  type GalleryPhoto,
} from "@/lib/project-images";
import {
  capstoneProject,
  featuredProjects,
  mastersProjects,
  moreProjects,
  type ProjectFeature,
  projectDocs,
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
  banner?: StaticImageData;
  team?: StaticImageData;
  gallery?: readonly GalleryPhoto[];
  features?: readonly ProjectFeature[];
  meta?: readonly { label: string; value: string }[];
  photosOnly?: boolean;
  posters?: boolean;
  gradient?: string;
  moreInfo?: boolean;
  highlight?: string;
  site?: string;
  docs: readonly { label: string; href: string }[];
};

function docsFor(title: string) {
  const pdf = projectPdfs[title];
  return projectDocs[title] ?? (pdf ? [{ label: "Docs PDF", href: pdf }] : []);
}

function toProject(
  project:
    | (typeof featuredProjects)[number]
    | (typeof moreProjects)[number]
    | (typeof mastersProjects)[number]
    | typeof capstoneProject,
  category: string,
  uid: string
): Project {
  return {
    uid,
    title: project.title,
    category,
    description: project.description,
    tags: project.tags,
    image: projectImages[project.title],
    banner: projectBanners[project.title],
    team: projectTeamPhotos[project.title],
    gallery: projectGallery[project.title],
    features: "features" in project ? project.features : undefined,
    meta: "meta" in project ? project.meta : undefined,
    photosOnly: "photosOnly" in project ? project.photosOnly : undefined,
    highlight: "highlight" in project ? project.highlight : undefined,
    posters: "posters" in project ? project.posters : undefined,
    gradient: "gradient" in project ? project.gradient : undefined,
    moreInfo: "moreInfo" in project ? project.moreInfo : undefined,
    site: projectSites[project.title],
    docs: docsFor(project.title),
  };
}

const projects: Project[] = [
  ...featuredProjects.map((p) => ({ p, category: "Client work" })),
  ...moreProjects.map((p) => ({ p, category: "Web app" })),
].map(({ p, category }, index) => toProject(p, category, String(index)));

// Projects opened from a degree in Education.
const educationProjects = {
  masters: {
    label: "Projects",
    project: mastersProjects[0]
      ? toProject(mastersProjects[0], "Master's project", "masters-0")
      : undefined,
  },
  capstone: {
    label: "Capstone project",
    project: {
      ...toProject(capstoneProject, "BSIT Capstone project", "capstone-0"),
      highlight: "My BSIT capstone thesis, and one of my best outputs.",
    },
  },
} as const;

export type EducationProjectKey = keyof typeof educationProjects;

const linkLooks = {
  light: {
    primary: "bg-black text-white hover:bg-black/80",
    plain: "bg-black/5 text-black hover:bg-black/10",
  },
  onPhoto: {
    primary: "bg-white text-black hover:bg-white/85",
    plain: "bg-white/15 text-white backdrop-blur hover:bg-white/25",
  },
};

type LinkTone = keyof typeof linkLooks;

function LinkButton({
  href,
  primary,
  tone,
  children,
}: {
  href: string;
  primary?: boolean;
  tone: LinkTone;
  children: React.ReactNode;
}) {
  const look = primary ? linkLooks[tone].primary : linkLooks[tone].plain;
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

function ProjectLinks({
  project,
  tone = "light",
}: {
  project: Project;
  tone?: LinkTone;
}) {
  if (!project.site && project.docs.length === 0) return null;
  return (
    <div className="pointer-events-auto mt-6 flex flex-wrap gap-3">
      {project.site && (
        <LinkButton href={project.site} primary tone={tone}>
          Visit site
        </LinkButton>
      )}
      {project.docs.map((doc) => (
        <LinkButton key={doc.href} href={doc.href} tone={tone}>
          {doc.label}
        </LinkButton>
      ))}
    </div>
  );
}

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, transition: { duration: 0.05 } },
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="font-mono text-[11px] tracking-[0.2em] text-black/40 uppercase">
      {children}
    </h4>
  );
}

// `label` shows as a small tag on the photo; leave it out for no tag.
type Slide = {
  src: StaticImageData;
  alt: string;
  label?: string;
  position: string;
  fit?: "contain";
};

// A swipeable row of photos with arrows, dots and a label for the current
// photo. Anything passed as children is laid over the bottom of it.
function PhotoSlider({
  slides,
  label,
  className,
  children,
}: {
  slides: readonly Slide[];
  label: string;
  className: string;
  children?: React.ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const goTo = (next: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    setIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  const hasMany = slides.length > 1;
  const current = slides[index];

  return (
    <div className={`relative w-full shrink-0 overflow-hidden bg-neutral-900 ${className}`}>
      <motion.div
        ref={trackRef}
        onScroll={onScroll}
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.05 } }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        aria-label={label}
        aria-roledescription="carousel"
        className="absolute inset-0 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            className="relative h-full w-full shrink-0 snap-center"
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="(max-width: 768px) 100vw, 1200px"
              className={`${slide.fit === "contain" ? "object-contain" : "object-cover"} ${slide.position}`}
            />
          </div>
        ))}
      </motion.div>

      {children && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/0" />
      )}

      <div className="absolute top-4 left-4 flex items-center gap-3">
        {current?.label && (
          <span className="pointer-events-none rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {current.label}
          </span>
        )}
        {hasMany && (
          <div className="flex gap-1.5 rounded-full bg-black/30 px-2 py-1.5 backdrop-blur">
            {slides.map((slide, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                className={`h-1.5 cursor-pointer rounded-full transition-all ${i === index ? "w-6 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"}`}
              />
            ))}
          </div>
        )}
      </div>

      {hasMany && (
        <>
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Previous photo"
            className="absolute top-1/2 left-3 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/90 text-black shadow-sm backdrop-blur transition hover:bg-white disabled:pointer-events-none disabled:opacity-0"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index === slides.length - 1}
            aria-label="Next photo"
            className="absolute top-1/2 right-3 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/90 text-black shadow-sm backdrop-blur transition hover:bg-white disabled:pointer-events-none disabled:opacity-0"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </>
      )}

      {children}
    </div>
  );
}

// Slides for a project: its screenshot or output photo, then the team
// photo. A project with its own gallery shows only the gallery photos.
function projectSlides(project: Project, caseStudy: boolean): Slide[] {
  const slides: Slide[] = [];
  if (project.image && !project.gallery) {
    slides.push({
      src: project.image,
      alt: caseStudy ? `The ${project.title} prototype` : `${project.title} screenshot`,
      label: caseStudy ? "Output" : "Screenshot",
      position: caseStudy ? "object-center" : "object-top",
    });
  }
  for (const photo of project.gallery ?? []) {
    slides.push({ ...photo, position: photo.position ?? "object-[center_70%]" });
  }
  if (project.team) {
    slides.push({
      src: project.team,
      alt: `The team behind ${project.title}, standing with the prototype`,
      label: "The team",
      position: "object-[center_35%]",
    });
  }
  return slides;
}

// The dots button on a full-photo pop-up: shows or hides the description.
function MoreInfo({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <div className="pointer-events-auto mt-4">
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="mb-4 max-h-[50vh] max-w-xl space-y-3 overflow-y-auto"
          >
            {project.meta && (
              <ul className="space-y-0.5">
                {project.meta.map((item) => (
                  <li key={item.label} className="text-sm font-medium text-white">
                    {item.value}
                  </li>
                ))}
              </ul>
            )}
            {project.highlight && (
              <p className="font-medium text-white">{project.highlight}</p>
            )}
            <p className="text-base/7 text-white/80">{project.description}</p>
            {project.features && (
              <ul className="space-y-1">
                {project.features.map((feature) => (
                  <li key={feature.title} className="text-sm/6 text-white/80">
                    <span className="font-semibold text-white">{feature.title}:</span>{" "}
                    {feature.points.join(" ")}
                  </li>
                ))}
              </ul>
            )}
            {project.tags.length > 0 && (
              <p className="text-sm text-white/60">{project.tags.join(" · ")}</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Hide details" : "Show details"}
        className="grid size-10 cursor-pointer place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25"
      >
        <Ellipsis className="size-5" aria-hidden="true" />
      </button>
    </div>
  );
}

// Hero for case studies: the photo slider with the title laid over it.
// Photo-only projects fill the whole pop-up, with the buttons on the photo.
function CaseStudyHero({ project, id }: { project: Project; id: string }) {
  const height = project.photosOnly ? "h-[70dvh] sm:h-[75vh]" : "h-72 sm:h-[26rem]";
  return (
    <PhotoSlider
      slides={projectSlides(project, true)}
      label={`${project.title} photos`}
      className={height}
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 sm:p-10">
        <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-white uppercase ring-1 ring-white/25 backdrop-blur">
          {project.category}
        </span>
        <motion.h3
          layoutId={`title-${project.title}-${id}`}
          id={`title-${project.uid}-${id}`}
          className="mt-3 max-w-xl text-2xl/tight font-semibold tracking-tight text-balance text-white sm:text-4xl/tight"
        >
          {project.title}
        </motion.h3>
        {project.moreInfo && <MoreInfo project={project} />}
        {project.photosOnly && <ProjectLinks project={project} tone="onPhoto" />}
      </div>
    </PhotoSlider>
  );
}

function CaseStudyBody({ project }: { project: Project }) {
  return (
    <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="space-y-10">
      {project.meta && (
        <ul className="space-y-1">
          {project.meta.map((item) => (
            <li key={item.label} className="text-sm font-medium text-black/70">
              {item.value}
            </li>
          ))}
        </ul>
      )}

      <section>
        <SectionLabel>Overview</SectionLabel>
        <p className="mt-3 text-base/7 text-black/70 sm:text-lg/8">{project.description}</p>
        {project.tags.length > 0 && (
          <p className="mt-3 text-sm text-black/50">{project.tags.join(" · ")}</p>
        )}
      </section>

      {project.features && (
        <section>
          <SectionLabel>Key features</SectionLabel>
          <ul className="mt-4 space-y-4">
            {project.features.map((feature) => (
              <li
                key={feature.title}
                className="grid gap-1 sm:grid-cols-[12rem_1fr] sm:gap-6"
              >
                <p className="font-semibold tracking-tight text-black">{feature.title}</p>
                <p className="text-sm/6 text-black/60">{feature.points.join(" ")}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <ProjectLinks project={project} />
    </motion.div>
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

  // Projects with features, or photo-only ones, get the case-study layout.
  const caseStudy = Boolean(project.features || project.photosOnly);
  let panelWidth = caseStudy ? "max-w-3xl" : "max-w-2xl";
  if (project.photosOnly) panelWidth = "max-w-4xl";
  // Posters are 4:5, so a 75vh-tall pop-up is 60vh wide.
  if (project.posters) panelWidth = "max-w-[60vh]";

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center p-4 sm:p-6">
      <motion.div
        ref={panelRef}
        layoutId={`card-${project.title}-${id}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`title-${project.uid}-${id}`}
        className={`relative flex max-h-[85dvh] w-full flex-col overflow-hidden rounded-3xl bg-white ${panelWidth}`}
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

        {!caseStudy && project.gallery && (
          <PhotoSlider
            slides={projectSlides(project, false)}
            label={`${project.title} photos`}
            className="h-64 sm:h-96"
          />
        )}

        {!caseStudy && !project.gallery && project.banner && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.05 } }}
            className="w-full shrink-0"
          >
            <Image
              src={project.banner}
              alt={`${project.title} banner`}
              sizes="(max-width: 672px) 100vw, 672px"
              className="h-auto max-h-[50vh] w-full bg-white object-contain"
            />
          </motion.div>
        )}

        {!caseStudy && !project.gallery && !project.banner && project.image && (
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

        {caseStudy ? (
          <div className="overflow-y-auto">
            <CaseStudyHero project={project} id={id} />
            {!project.photosOnly && (
              <div className="p-6 sm:p-10">
                <CaseStudyBody project={project} />
              </div>
            )}
          </div>
        ) : (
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
            {project.highlight && (
              <p className="mt-5 font-medium text-black">{project.highlight}</p>
            )}
            <p className="mt-5 text-base/7 text-black/70">{project.description}</p>
            <ProjectLinks project={project} />
          </motion.div>
        </div>
        )}
      </motion.div>
    </div>
  );
}

// The picture on a project's card: its first gallery photo, its banner or
// its screenshot. Posters keep their top (the headline) in view.
function coverFor(project: Project) {
  const first = project.gallery?.[0];
  if (first) {
    const position = project.posters ? "object-top" : first.position;
    return { src: first.src, position: position ?? "object-[center_70%]" };
  }
  const src = project.banner ?? project.image;
  return src ? { src, position: "object-center" } : undefined;
}

function ProjectCard({
  project,
  id,
  onOpen,
}: {
  project: Project;
  id: string;
  onOpen: (trigger: HTMLButtonElement) => void;
}) {
  const cover = coverFor(project);
  return (
    <li>
      <motion.button
        type="button"
        layoutId={`card-${project.title}-${id}`}
        onClick={(event) => onOpen(event.currentTarget)}
        className={`group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br text-left md:rounded-3xl ${project.gradient ?? "from-neutral-700 to-neutral-900"}`}
      >
        {cover && (
          <Image
            src={cover.src}
            alt=""
            fill
            sizes="50vw"
            className={`object-cover transition-transform duration-500 group-hover:scale-105 ${cover.position}`}
          />
        )}
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

        <span className="absolute top-2.5 right-2.5 grid size-7 place-items-center rounded-full bg-white/90 text-black backdrop-blur transition-transform duration-300 group-hover:rotate-45 md:top-4 md:right-4 md:size-10">
          <ArrowUpRight className="size-3.5 md:size-4" aria-hidden="true" />
        </span>

        <span className="absolute inset-x-0 bottom-0 p-3 md:p-6">
          <span className="font-mono text-[9px] tracking-[0.15em] text-white/70 uppercase md:text-[11px] md:tracking-[0.2em]">
            {project.category}
          </span>
          <motion.span
            layoutId={`title-${project.title}-${id}`}
            className="mt-0.5 block text-base/tight font-semibold tracking-tight text-white md:mt-1 md:text-3xl"
          >
            {project.title}
          </motion.span>
        </span>
      </motion.button>
    </li>
  );
}

// One open project at a time: focus returns to the button that opened it,
// Escape closes it and the page behind does not scroll.
function useProjectDialog() {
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

  const dialog =
    typeof document === "undefined"
      ? null
      : createPortal(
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
        );

  return { id, open, dialog };
}

export function ProjectList() {
  const { id, open, dialog } = useProjectDialog();

  return (
    <MotionConfig reducedMotion="user">
      {dialog}

      <ul id="project-list" className="grid w-full grid-cols-2 gap-3 md:gap-5">
        {projects.map((project) => (
          <ProjectCard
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

// The button under a degree in Education that opens its project.
export function EducationProjectButton({ which }: { which: EducationProjectKey }) {
  const { id, open, dialog } = useProjectDialog();
  const { label, project } = educationProjects[which];
  if (!project) return null;

  return (
    <MotionConfig reducedMotion="user">
      {dialog}
      <motion.button
        type="button"
        layoutId={`card-${project.title}-${id}`}
        onClick={(event) => open(project, event.currentTarget)}
        aria-label={`${label}: ${project.title}`}
        className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-black/80"
      >
        {label}
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </motion.button>
    </MotionConfig>
  );
}
