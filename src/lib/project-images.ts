import type { StaticImageData } from "next/image";
import marboysWeb from "@/img/Marboys/Marboys_Web.png";
import projectGo from "@/img/ProjectGo/projectgo1.png";
import projectGoLogin from "@/img/ProjectGo/projectgo2.png";
import sweetsAndBakedBanner from "@/img/Sweets&Baked/BG.png";
import theExquisiteBanner from "@/img/TheExquisite/BG.png";
import ratoPhLogo from "@/img/RatoPH/RatoPh.jpg";
import chromeitMain from "@/img/Chromeit/Main.png";
import chromeitShop from "@/img/Chromeit/1.png";
import chromeitDrop from "@/img/Chromeit/2.png";
import chromeitPiece from "@/img/Chromeit/3.png";
import tidemarkMain from "@/img/Tidemark/main.png";
import tidemarkQuote from "@/img/Tidemark/1.png";
import tidemarkProducts from "@/img/Tidemark/2.png";
import kapehHero from "@/img/KapehPOS/KapehPOS-hero.jpg";
import kapehMenu from "@/img/KapehPOS/KapehPOS-menu.jpg";
import kapehRoles from "@/img/KapehPOS/KapehPOS-every-role.jpg";
import kapehOwner from "@/img/KapehPOS/KapehPOS-owner.jpg";
import kapehWeBuild from "@/img/KapehPOS/KapehPOS-we-build.jpg";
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
  RatoPH: ratoPhLogo,
};

// Team photos shown inside a project's pop-up, keyed by project title.
export const projectTeamPhotos: Record<string, StaticImageData> = {
  "Smart Poultry Farm Monitoring and Controlling System": poultryTeam,
};

// Extra photos shown in a project's pop-up slider, after its screenshot.
// `position` sets which part of the photo stays in view when it is cropped.
// `fit: "contain"` shows the whole photo instead, for posters with text.
export type GalleryPhoto = {
  src: StaticImageData;
  alt: string;
  position?: string;
  fit?: "contain";
};

export const projectGallery: Record<string, readonly GalleryPhoto[]> = {
  "Tidemark Timber": [
    { src: tidemarkMain, alt: "The Tidemark Timber home page", position: "object-top" },
    { src: tidemarkQuote, alt: "The Tidemark Timber export quote form", position: "object-top" },
    { src: tidemarkProducts, alt: "The Tidemark Timber products page", position: "object-top" },
  ],
  "CHROMEIT™": [
    { src: chromeitMain, alt: "The CHROMEIT home page", position: "object-center" },
    { src: chromeitShop, alt: "The CHROMEIT shop page with all pieces", position: "object-center" },
    { src: chromeitDrop, alt: "A new drop on the CHROMEIT shop page", position: "object-center" },
    { src: chromeitPiece, alt: "A CHROMEIT product page", position: "object-center" },
  ],
  "Coffee POS": [
    { src: kapehHero, alt: "Coffee POS poster: made for your coffee shop", fit: "contain" },
    { src: kapehMenu, alt: "Coffee POS poster: menu close-up", fit: "contain" },
    { src: kapehRoles, alt: "Coffee POS poster: every role", fit: "contain" },
    { src: kapehOwner, alt: "Coffee POS poster: owner control", fit: "contain" },
    { src: kapehWeBuild, alt: "Coffee POS poster: we build your POS system", fit: "contain" },
  ],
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
