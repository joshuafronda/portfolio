"use client";

import React from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";
import { featuredProjects } from "@/lib/site-data";

export function AppleCardsCarouselDemo() {
  const cards = data.map((card, index) => (
    <Card key={card.title} card={card} index={index} />
  ));

  return (
    <div className="w-full h-full pt-20 pb-0">
      <h2 className="max-w-7xl pl-4 mx-auto text-xl md:text-5xl font-bold text-neutral-800 font-sans">
        Projects I&apos;ve shipped.
      </h2>
      <Carousel items={cards} />
    </div>
  );
}

const ProjectContent = ({
  description,
  tags,
}: {
  description: string;
  tags: readonly string[];
}) => {
  return (
    <div className="bg-[#F5F5F7] p-8 md:p-14 rounded-3xl mb-4">
      <p className="text-neutral-600 text-base md:text-2xl font-sans max-w-3xl mx-auto">
        {description}
      </p>
      <div className="mt-6 flex flex-wrap gap-2 max-w-3xl mx-auto">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-white px-3 py-1 text-xs font-medium text-neutral-600"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

const data = featuredProjects.map((project) => ({
  category: project.tag,
  title: project.title,
  gradient: project.gradient,
  content: (
    <ProjectContent description={project.description} tags={project.tags} />
  ),
}));
