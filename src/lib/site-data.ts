import type { StaticImageData } from "next/image";
import marboysLogo from "@/img/Marboys/Marboys.jpg";
import sweetsAndBakedLogo from "@/img/Sweets&Baked/Sweets&Baked.jpg";
import theExquisiteLogo from "@/img/TheExquisite/Theexquisite.jpg";
import ratoPhLogo from "@/img/RatoPH/RatoPh.jpg";
import huaweiGroupPhoto from "@/img/Huawei/Huawei_Reward_Groupshot.jpeg";
import speakerPhoto from "@/img/Speakers/Speaker1.jpeg";
import speakerCrowdPhoto from "@/img/Speakers/Speaker2.jpeg";
import speakerCertificatePhoto from "@/img/Speakers/Speaker3.jpeg";
import huaweiAwardPhoto from "@/img/Huawei/Huawei_Reward.jpeg";
import shellGraduationPhoto from "@/img/Shell_Graduate/Shell-graduation.jpg";
import shellMilestonePhoto from "@/img/Shell_Graduate/Shell-milestone-award.jpg";

export const profile = {
  name: "Joshua Fronda",
  role: "Full Stack Developer",
  tagline:
    "A dedicated and results-driven professional with experience in web and mobile development.",
  location: "Batangas, PH",
  available: true,
  email: "frondajosh3@gmail.com",
  github: "https://github.com/joshuafronda",
  linkedin: "https://www.linkedin.com/in/joshuafronda/",
  twitter: "https://x.com/your-handle",
  resumeUrl: "/resume.pdf",
  bio: [
    "AI Prompt Engineer — leveraging tools like Claude, Gemini, GLM, ChatGPT, Kimi, and Cursor to accelerate development workflows and deliver quality solutions.",
    "This site is a small proof of that: every animated piece on this page is built from Skiper UI's free component set, wired together into one page instead of a components gallery.",
  ],
};

export const stats = [
  { label: "Live projects", value: 8, suffix: "" },
  { label: "Years coding", value: 4, suffix: "+" },
  { label: "Students taught", value: 2900, suffix: "+" },
  { label: "National rank", value: 2, suffix: "nd" },
];

export const rightNow = [
  "Full Stack Developer @ Assistly Pro (US, remote)",
  "IT/CS Instructor @ Batangas State University TNEU",
  "Pursuing MIT — Batangas State University (2025–present)",
  "Teaching Mobile Dev & Web Design courses",
  "Shipping Marboys POS v2",
  "Exploring agentic dev workflows (Claude, Cursor)",
];

export const education: readonly {
  status: "in-progress" | "done";
  period: string;
  title: string;
  note: string;
  // Shows a button that opens this project (see project-list.tsx).
  project?: "masters" | "capstone";
  scholarship?: {
    title: string;
    period: string;
    org: string;
    items: readonly { title: string; date: string }[];
    photos: readonly { src: StaticImageData; alt: string }[];
  };
}[] = [
  {
    status: "in-progress",
    period: "2025 – Present",
    title: "Master of Information Technology",
    note: "Batangas State University — Graduate School",
    project: "masters",
  },
  {
    status: "done",
    period: "2021 – 2025",
    title: "BSIT — Business Analytics",
    note: "Batangas State University — The National Engineering University",
    project: "capstone",
    scholarship: {
      title: "STEP Scholars",
      period: "2024 – 2025",
      org: "Pilipinas Shell Foundation, Inc.",
      items: [
        { title: "Science and Technology Education Program (STEP)", date: "Aug 2025" },
        { title: "The Milestone Awardee", date: "Aug 2025" },
        {
          title: "Leadership Enhancement and Attitude Development (LEAD)",
          date: "Jun 2025",
        },
      ],
      photos: [
        {
          src: shellGraduationPhoto,
          alt: "Joshua and his mother at the Pilipinas Shell Foundation STEP and STLC Scholars graduation ceremony",
        },
        {
          src: shellMilestonePhoto,
          alt: "Joshua holding his STEP certificate of completion and Milestone Awardee certificate",
        },
      ],
    },
  },
];

export const rotatingWords = [
  "Full Stack Developer",
  "AI Prompt Engineer",
  "React & Next.js",
  "Web & Mobile Development",
  "IT/CS Instructor",
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "Python", "PHP"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Vite"],
  },
  {
    title: "Backend & Data",
    items: ["Django", "MySQL", "PostgreSQL", "MongoDB", "Convex", "Firebase"],
  },
  {
    title: "Tools & Platforms",
    items: [
      "Git",
      "Ubuntu",
      "Nginx",
      "WordPress",
      "Cursor",
      "Windsurf",
      "Antigravity",
      "Visual Studio",
    ],
  },
];

export const featuredProjects = [
  {
    title: "Marboys Website & POS System",
    tag: "Live Client Work",
    description:
      "A website for their customers and a POS for their staff.",
    tags: ["Website", "POS", "Analytics"],
    gradient: "from-orange-400 via-rose-400 to-purple-500",
    // The pop-up shows only the photos and the buttons.
    photosOnly: true,
  },
  {
    title: "Project Go",
    tag: "Live Client Work",
    description:
      "A project workspace where owners, managers, finance and engineers each see only what they need, with real-time chat.",
    tags: [],
    // Full-photo pop-up; the dots button shows the description.
    photosOnly: true,
    moreInfo: true,
    gradient: "from-emerald-400 via-teal-400 to-cyan-500",
  },
  // Details pending: add a description, link and screenshot when ready.
  // The tag is the kind of business.
  {
    title: "RatoPH",
    tag: "Client Work",
    description: "Details coming soon.",
    tags: ["Photobooth"],
    gradient: "from-neutral-400 via-neutral-600 to-neutral-800",
  },
  {
    title: "The Exquisite",
    tag: "Client Work",
    description: "Details coming soon.",
    tags: [],
    gradient: "from-stone-300 via-amber-200 to-rose-300",
  },
  {
    title: "Sweets & Baked",
    tag: "Client Work",
    description:
      "When they were starting out, they needed a POS and a website to support their sales and keep track of everything. I built both for them.",
    tags: [],
    gradient: "from-pink-300 via-fuchsia-300 to-purple-400",
  },
  {
    title: "CHROMEIT™",
    tag: "Client Work",
    highlight: "Good pieces keep moving",
    description:
      "CHROMEIT™ is a thrift shop for ukay-ukay finds. It brings together streetwear, footwear and accessories from different eras. Open a piece to look closer at its shape, stitching and details. The photos are independent design studies created for this archive.",
    tags: [],
    gradient: "from-slate-300 via-slate-400 to-slate-600",
    photosOnly: true,
    moreInfo: true,
  },
  {
    title: "Tidemark Timber",
    tag: "Client Work",
    description:
      "Founded to simplify international procurement of Canadian softwood and hardwood fibre, Tidemark consolidates production across family-owned coastal and interior sawmills alongside dedicated Vancouver port reload yards.",
    tags: [],
    gradient: "from-indigo-400 via-indigo-600 to-slate-800",
    photosOnly: true,
    moreInfo: true,
  },
] as const;

// My BSIT capstone. Shown only from the BSIT entry in Education.
export const capstoneProject = {
  title: "EASYtizen",
  description:
    "A web and mobile app for barangay document requests and data analytics.",
  tags: ["Web + Mobile", "GovTech", "Data"],
  // Full-photo pop-up; the dots button shows the description.
  photosOnly: true,
  moreInfo: true,
} as const;

// Extra (non-client) projects. Empty for now; add entries to show them again.
// Our own products, shown without a client name.
export const moreProjects: readonly {
  title: string;
  description: string;
  tags: readonly string[];
  photosOnly?: boolean;
  moreInfo?: boolean;
  posters?: boolean;
}[] = [
  {
    title: "Coffee POS",
    description:
      "A coffee shop POS with its own screens for the owner, cashier and barista: orders, payments, stock, shifts and sales reports.",
    tags: [],
    // Poster-shaped full-photo pop-up; the dots button shows the description.
    photosOnly: true,
    moreInfo: true,
    posters: true,
  },
];

// Master's of Information Technology projects. Output and team photos
// live in project-images.ts, keyed by title.
export type ProjectFeature = { title: string; points: readonly string[] };

export const mastersProjects: readonly {
  title: string;
  description: string;
  tags: readonly string[];
  meta: readonly { label: string; value: string }[];
  features: readonly ProjectFeature[];
  photosOnly?: boolean;
  moreInfo?: boolean;
}[] = [
  {
    title: "Smart Poultry Farm Monitoring and Controlling System",
    description:
      "An IoT system that monitors and controls a poultry house in real time, for healthier birds and lower costs.",
    tags: ["IoT", "Automation", "Data analytics"],
    // Full-photo pop-up; the dots button shows the details.
    photosOnly: true,
    moreInfo: true,
    meta: [
      { label: "Program", value: "Master of Information Technology" },
      {
        label: "School",
        value: "Batangas State University — The National Engineering University",
      },
      { label: "Built with", value: "IoT sensors & automated controls" },
    ],
    features: [
      {
        title: "Real-time monitoring",
        points: ["Temperature, humidity, air quality and light, tracked live."],
      },
      {
        title: "Climate control",
        points: ["Ventilation, heating and cooling adjust on their own."],
      },
      {
        title: "Smart lighting",
        points: ["Programmable LEDs that copy natural daylight."],
      },
    ],
  },
];

export const experience = [
  {
    period: "2026 — Present",
    role: "Full Stack Developer",
    org: "Assistly Pro - Remote US Based",
    points: [
      "Working full-time as a Full Stack Developer for US-based Assistly Pro (remote)",
      "Developing and maintaining custom web and mobile applications using modern full-stack technologies",
      "Collaborating on remote, cross-functional teams to deliver scalable software solutions",
      "Managing and optimizing database designs, APIs, and front-end interfaces",
    ],
  },
  {
    period: "2025 — 2026",
    role: "IT/CS Instructor",
    org: "Batangas State University TNEU — Alangilan Campus",
    points: [
      "Teaching Advanced Computer Programming & Networking courses",
      "Teaching Mobile Computing and Mobile Development",
      "Conducting Web Designing classes",
      "Pursuing Master's in Information Technology (Graduate School, 2025)",
    ],
  },
  {
    period: "Feb — Apr 2025",
    role: "Full Stack Developer Intern",
    org: "Batangas State University TNEU — Main Campus",
    points: [
      "Developed web and mobile applications & maintained backend services",
      "Managed WordPress, deployed apps on Ubuntu servers, configured Nginx",
      "Collaborated in Agile teams (sprint planning, stand-ups, retrospectives)",
      "Tracked tasks via Trello and used Git for version control",
    ],
  },
] as const;

export const achievements = [
  {
    title: "10th Huawei ICT Competition 2025–2026",
    image: huaweiGroupPhoto,
    kicker: "Innovation Track · Philippines",
    badge: "2nd Place",
    description:
      "Out of 2,900 students across the Philippines, NEXT CS won Second Prize in the Innovation Track, representing the CICS Department and our universities.",
    stats: [
      { label: "Place", value: "2nd" },
      { label: "Students", value: "2,900+" },
      { label: "Scope", value: "PH National" },
    ],
    photos: [
      { src: huaweiGroupPhoto, alt: "Group photo from the Huawei ICT Competition 2025–2026" },
      {
        src: huaweiAwardPhoto,
        alt: "Second Prize certificate, medal and prizes from the Huawei ICT Competition 2025–2026",
      },
    ],
  },
  {
    title: "Trick or Tech: The AI Dilemma",
    image: speakerPhoto,
    kicker: "Resource Speaker · Tech Talk",
    badge: "Speaker",
    description:
      "Invited as a Resource Speaker for the tech talk hosted by the CICS Department of Batangas State University — TNEU, Mabini Campus.",
    stats: [{ label: "Hosted by", value: "CICS Mabini — BatStateU TNEU" }],
    photos: [
      { src: speakerPhoto, alt: "Joshua at the Trick or Tech: The AI Dilemma tech talk" },
      { src: speakerCrowdPhoto, alt: "Students at the Trick or Tech tech talk" },
      {
        src: speakerCertificatePhoto,
        alt: "Joshua with students after the tech talk, holding a certificate of appreciation",
      },
    ],
  },
] as const;

export const contactMethods = [
  {
    title: "Email",
    description: "Reach out for project inquiries, collaborations, or freelance work.",
    cta: "Send Email",
    href: "mailto:frondajosh3@gmail.com",
  },
  {
    title: "Live Chat",
    description: "Connect with me on LinkedIn for quick conversations and networking.",
    cta: "Message on LinkedIn",
    href: "https://www.linkedin.com/in/joshuafronda/",
  },
  {
    title: "GitHub",
    description: "Explore my open-source projects, contributions, and code repositories.",
    cta: "View Profile",
    href: "https://github.com/joshuafronda",
  },
  {
    title: "Resume / Docs",
    description: "Download my resume or view detailed project documentation.",
    cta: "View Resume",
    href: "/resume.pdf",
  },
] as const;

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Work", href: "#work" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export type ProjectDesign = {
  actors: readonly string[];
  modules: readonly string[];
  hosting?: string;
};

export const projectDesigns: Record<string, ProjectDesign> = {
  "Marboys Website": {
    actors: ["Visitors", "Business owner"],
    modules: ["Landing page", "Product highlights", "Brand story", "Contact gateway"],
    hosting: "Firebase Hosting",
  },
  "Marboys POS & Management System": {
    actors: ["Staff", "Admin"],
    modules: [
      "Order processing",
      "Inventory",
      "Sales analytics",
      "Receipt generation",
      "Low-stock alerts",
      "Sales dashboards",
    ],
  },
  "Project Go": {
    actors: ["Owners", "Managers", "Finance", "Engineers"],
    modules: [
      "Role-based workflows",
      "Rigid permissions",
      "Real-time collaboration",
      "Project-linked messaging",
    ],
  },
  EASYtizen: {
    actors: ["Residents", "Barangay staff"],
    modules: ["Web app", "Mobile app", "Document requests", "Data analytics"],
  },
};

export const projectLinks: Record<string, string> = {
  "Coffee POS": "https://kapehpos.vercel.app",
  "CHROMEIT™": "https://chromeit.web.app",
  "Marboys Website & POS System": "https://marboys-2019.web.app/",
  "Project Go": "/background",
  EASYtizen: "https://fir-config-6ca5c.web.app/",
  RatoPH: "https://ratophotobooth.web.app/",
  "Sweets & Baked": "https://sweets-baked.vercel.app/",
};

export const projectSites: Record<string, string> = {
  "CHROMEIT™": "https://chromeit.web.app",
  "Coffee POS": "https://kapehpos.vercel.app",
  "Marboys Website & POS System": "https://marboys-2019.web.app/",
  EASYtizen: "https://fir-config-6ca5c.web.app/",
  RatoPH: "https://ratophotobooth.web.app/",
  "Sweets & Baked": "https://sweets-baked.vercel.app/",
};

// One "Docs PDF" button per project (older pages use this).
export const projectPdfs: Record<string, string> = {
  "Marboys Website & POS System":
    "https://drive.google.com/file/d/10OU8cXXACVD-fhRuoX6Ig9ilDTTwkFT6/view?usp=sharing",
};

// Projects with more than one document get a button for each.
export const projectDocs: Record<string, readonly { label: string; href: string }[]> = {
  "Marboys Website & POS System": [
    {
      label: "Website docs",
      href: "https://drive.google.com/file/d/10OU8cXXACVD-fhRuoX6Ig9ilDTTwkFT6/view?usp=sharing",
    },
    {
      label: "POS docs",
      href: "https://drive.google.com/file/d/1DjFJuMGMWOFGlqmzXZVtJDB9OSwXwCy9/view?usp=sharing",
    },
  ],
};

export const certifications = [
  { title: "Certificate of Achievement – Second Prize Innovation Track", issuer: "Huawei ICT Competition", date: "Dec 2025" },
  { title: "Cybersecurity", issuer: "Asian Development Bank (ADB)", date: "Dec 2025" },
  { title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate", issuer: "Oracle", date: "Dec 2025" },
  { title: "Introduction to Data Science", issuer: "Cisco", date: "Nov 2025" },
  { title: "AWS Academy Cloud Architecting", issuer: "Amazon Web Services (AWS)", date: "May 2025" },
  { title: "AWS Academy Cloud Foundations", issuer: "Amazon Web Services (AWS)", date: "Apr 2025" },
] as const;

// Businesses I've worked with. A client without a `logo` is shown as text.
// `kind` is the type of business; `impact` is how my service helped them,
// written in my own voice (not a quote from the client).
export const clients: {
  name: string;
  kind: string;
  impact: string;
  logo?: StaticImageData;
}[] = [
  {
    name: "Marboys",
    kind: "Billiards club",
    logo: marboysLogo,
    impact:
      "A POS and management system that supports their sales every day: orders, inventory, low-stock alerts and sales reports in one place, with quick support when they need it.",
  },
  {
    name: "The Exquisite",
    kind: "Bouquet shop",
    logo: theExquisiteLogo,
    impact:
      "An elegant website that shows their bouquets at their best, so customers can browse the flowers and find the right arrangement.",
  },
  {
    name: "Sweets & Baked",
    kind: "Cake shop",
    logo: sweetsAndBakedLogo,
    impact:
      "A quality website that puts their cakes and products front and centre, so customers can see everything they offer before they order.",
  },
  {
    name: "RatoPH",
    kind: "Photobooth",
    logo: ratoPhLogo,
    impact:
      "A website for a photobooth service built around capturing moments with loved ones and friends, so customers can see what to expect before they book.",
  },
];

// Real, client-approved quotes only. While this list is empty the section
// shows "How I help businesses" (the `impact` lines above) instead.
export const testimonials: {
  quote: string;
  name: string;
  role: string;
  company: string;
}[] = [];
