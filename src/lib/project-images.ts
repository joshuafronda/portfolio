import type { StaticImageData } from "next/image";
import marboysWeb from "@/img/Marboys/Marboys_Web.png";
import projectGo from "@/img/ProjectGo/projectgo1.png";
import projectGoLogin from "@/img/ProjectGo/projectgo2.png";
import sweetsAndBakedBanner from "@/img/Sweets&Baked/BG.png";
import theExquisiteBanner from "@/img/TheExquisite/BG.png";
import poultryOutput from "@/img/Masters_Project/Output-banner.jpg";
import poultryTeam from "@/img/Masters_Project/Team-crop.jpg";
import marboysPosInUse1 from "@/img/Marboys/POS-in-use-1.jpg";
import marboysPosInUse2 from "@/img/Marboys/POS-in-use-2.jpg";
import easytizenHome from "@/img/Capstone/Easytizen-home.png";
import easytizenMobile from "@/img/Capstone/Easytizen-mobile.png";
import easytizenLogin from "@/img/Capstone/Easytizen-admin-login.png";

export const projectImages: Record<string, StaticImageData> = {
  "Marboys Website": marboysWeb,
  "Project Go": projectGo,
  EASYtizen: easytizenHome,
  "Smart Poultry Farm Monitoring and Controlling System": poultryOutput,
};

// Banners shown whole, at their own shape, at the top of a project's pop-up.
export const projectBanners: Record<string, StaticImageData> = {
  "Sweets & Baked": sweetsAndBakedBanner,
  "The Exquisite": theExquisiteBanner,
};

// Team photos shown inside a project's pop-up, keyed by project title.
export const projectTeamPhotos: Record<string, StaticImageData> = {
  "Smart Poultry Farm Monitoring and Controlling System": poultryTeam,
};

// Extra photos shown in a project's pop-up slider, after its screenshot.
// `position` sets which part of the photo stays in view when it is cropped.
export type GalleryPhoto = { src: StaticImageData; alt: string; position?: string };

export const projectGallery: Record<string, readonly GalleryPhoto[]> = {
  "Project Go": [
    { src: projectGo, alt: "The Project Go workspace", position: "object-top" },
    { src: projectGoLogin, alt: "The Project Go sign-in page", position: "object-center" },
  ],
  EASYtizen: [
    { src: easytizenHome, alt: "The EASYtizen home page", position: "object-top" },
    {
      src: easytizenMobile,
      alt: "The EASYtizen page showing the mobile app",
      position: "object-top",
    },
    { src: easytizenLogin, alt: "The EASYtizen admin login page", position: "object-center" },
  ],
  "Marboys Website & POS System": [
    {
      src: marboysPosInUse1,
      alt: "The Marboys POS running on a laptop at the Marboys counter",
    },
    {
      src: marboysPosInUse2,
      alt: "The Marboys POS point-of-sale screen at the Marboys counter",
    },
  ],
};
