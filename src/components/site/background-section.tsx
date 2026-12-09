import type { ReactNode } from "react";
import Image from "next/image";
import {
  EducationProjectButton,
  ProjectList,
} from "@/components/site/project-list";
import { PhotoGallery } from "@/components/site/photo-gallery";
import {
  achievements,
  certifications,
  education,
  experience,
} from "@/lib/site-data";

function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-10 flex items-end justify-between gap-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">{title}</h2>
        <p className="mt-2 text-black/60">{subtitle}</p>
      </div>
    </div>
  );
}

function Group({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-5 border-t border-black/10 py-10 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10 md:py-14">
      <div className="md:sticky md:top-10 md:self-start">
        <h3 className="font-mono text-xs tracking-[0.2em] text-black/50 uppercase">
          {label}
        </h3>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function Pill({ dark, children }: { dark?: boolean; children: ReactNode }) {
  const look = dark ? "bg-black text-white" : "border border-black/15 text-black/70";
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${look}`}>
      {children}
    </span>
  );
}

function Experience() {
  return (
    <ol className="divide-y divide-black/10">
      {experience.map((job) => (
        <li key={job.role + job.org} className="py-6 first:pt-0 last:pb-0">
          <p className="font-mono text-xs text-black/40">{job.period}</p>
          <h4 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
            {job.role}
          </h4>
          <p className="mt-1 text-black/60">{job.org}</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-[13px]/5 text-black/70 sm:text-sm md:gap-x-8">
            {job.points.map((point) => (
              <li key={point} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-black/40" />
                {point}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

function Achievements() {
  return (
    <ul className="space-y-4">
      {achievements.map((item) => (
        <li
          key={item.title}
          className="relative isolate overflow-hidden rounded-2xl border border-black/10 bg-white/40 p-6 md:p-8"
        >
          {/* Event photo as a soft background, fading out toward the text */}
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 900px"
            className="-z-10 object-cover opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent)] md:opacity-40 md:[mask-image:linear-gradient(to_left,black_15%,transparent_75%)]"
          />
          <div className="flex flex-wrap items-center gap-3">
            <Pill dark>{item.badge}</Pill>
            <p className="font-mono text-xs text-black/40">{item.kicker}</p>
          </div>
          <h4 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
            {item.title}
          </h4>
          <p className="mt-3 max-w-2xl text-black/70">{item.description}</p>
          <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
            {item.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-xs text-black/40 uppercase">{stat.label}</dt>
                <dd className="mt-1 text-lg font-semibold">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <PhotoGallery photos={item.photos} variant="button" />
        </li>
      ))}
    </ul>
  );
}

function Education() {
  return (
    <ul className="divide-y divide-black/10">
      {education.map((item) => (
        <li
          key={item.title}
          className="grid gap-2 py-6 first:pt-0 last:pb-0 sm:grid-cols-[8rem_1fr] sm:gap-6"
        >
          <p className="font-mono text-xs text-black/40 sm:pt-2">{item.period}</p>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h4 className="text-xl font-semibold tracking-tight md:text-2xl">
                {item.title}
              </h4>
              {item.status === "in-progress" && <Pill>In progress</Pill>}
            </div>
            <p className="mt-1 text-black/60">{item.note}</p>
            {item.project && <EducationProjectButton which={item.project} />}
            {item.scholarship && (
              <div className="mt-8">
                <div className="flex flex-wrap items-center gap-3">
                  <h5 className="text-lg font-semibold tracking-tight">
                    {item.scholarship.title}
                  </h5>
                  <Pill>{item.scholarship.period}</Pill>
                </div>
                <p className="mt-1 text-sm text-black/60">{item.scholarship.org}</p>
                <ul className="mt-4 space-y-2">
                  {item.scholarship.items.map((award) => (
                    <li key={award.title} className="text-sm/6">
                      <span className="font-medium text-black">{award.title}</span>
                      <span className="text-black/40"> · {award.date}</span>
                    </li>
                  ))}
                </ul>
                <PhotoGallery photos={item.scholarship.photos} />
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Certifications() {
  return (
    <ul className="grid grid-cols-2 gap-x-4 md:gap-x-10">
      {certifications.map((item) => (
        <li key={item.title} className="border-b border-black/10 py-4">
          <p className="text-sm font-medium md:text-base">{item.title}</p>
          <p className="mt-1 text-sm text-black/50">
            {item.issuer}
            <span aria-hidden="true"> · </span>
            <span className="font-mono text-xs">{item.date}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}

export function BackgroundSection() {
  return (
    <section
      id="background-details"
      className="w-full bg-[#f5f4f3] px-5 pt-16 pb-16 text-black md:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          title="Selected work"
          subtitle="Client systems I designed, built and shipped."
         
        />
        <ProjectList />

        <div className="mt-28">
          <SectionHeader
            title="Background"
            subtitle="Where I've worked, what I've won and what I've studied."
          />
          <Group label="Experience">
            <Experience />
          </Group>
          <Group label="Achievements">
            <Achievements />
          </Group>
          <Group label="Education">
            <Education />
          </Group>
          <Group label="Certifications">
            <Certifications />
          </Group>
        </div>
      </div>
    </section>
  );
}
