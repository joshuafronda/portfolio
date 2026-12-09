import type { StaticImageData } from "next/image";
import marboysWeb from "@/img/Marboys/Marboys_Web.png";
import projectGo from "@/img/projectgo1.png";
import easytizen from "@/img/EASYtizen.png";
import poultryOutput from "@/img/Masters_Project/Output-banner.jpg";
import poultryTeam from "@/img/Masters_Project/Team-crop.jpg";
import marboysPosInUse1 from "@/img/Marboys/POS-in-use-1.jpg";
import marboysPosInUse2 from "@/img/Marboys/POS-in-use-2.jpg";

export const projectImages: Record<string, StaticImageData> = {
  "Marboys Website": marboysWeb,
  "Project Go": projectGo,
  EASYtizen: easytizen,
  "Smart Poultry Farm Monitoring and Controlling System": poultryOutput,
};

// Team photos shown inside a project's pop-up, keyed by project title.
export const projectTeamPhotos: Record<string, StaticImageData> = {
  "Smart Poultry Farm Monitoring and Controlling System": poultryTeam,
};

// Extra photos shown in a project's pop-up slider, after its screenshot.
export type GalleryPhoto = { src: StaticImageData; alt: string };

export const projectGallery: Record<string, readonly GalleryPhoto[]> = {
  "Marboys Website & POS System": [
    {
      src: marboysPosInUse1,
      alt: "The Marboys POS running on a laptop at the Marboys counter",
    },
    {
      src: marboysPosInUse2,
      alt: "The Marboys POS point-of-sale screen at the Marboys counter",
    },
    { src: marboysWeb, alt: "The Marboys website home page" },
  ],
};
