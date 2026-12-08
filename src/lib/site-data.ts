import type { StaticImageData } from "next/image";
import marboysLogo from "@/img/Marboys.jpg";
import sweetsAndBakedLogo from "@/img/Sweets&Baked.jpg";
import theExquisiteLogo from "@/img/Theexquisite.jpg";
import ratoPhLogo from "@/img/RatoPh.jpg";
import huaweiGroupPhoto from "@/img/Huawei_Reward_Groupshot.jpeg";
import speakerPhoto from "@/img/Speaker1.jpeg";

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

export const education = [
  {
    status: "in-progress",
    period: "2025 – Present",
    title: "Master of Information Technology",
    note: "Batangas State University — Graduate School",
  },
  {
    status: "done",
    period: "2021 – 2025",
    title: "BSIT — Business Analytics",
    note: "Completed",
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
    title: "Marboys Website",
    tag: "Live Client Work",
    description:
      "A live client-commissioned business website for Marboys — a modern, responsive web presence with a dynamic landing page, product highlights, brand story, and a contact gateway. Built and deployed on Firebase Hosting, mobile-first and performance-optimized.",
    tags: ["Firebase", "Responsive", "Client Work"],
    gradient: "from-orange-400 via-rose-400 to-purple-500",
  },
  {
    title: "Marboys POS & Management System",
    tag: "Live Client Work",
    description:
      "A full-featured Point-of-Sale and Business Management System covering order processing, inventory, and sales analytics — with receipt generation, low-stock alerts, sales dashboards, and role-based access for staff and admin.",
    tags: ["Full-Stack", "POS", "Analytics"],
    gradient: "from-sky-400 via-indigo-400 to-violet-500",
  },
  {
    title: "Project Go",
    tag: "Live Client Work",
    description:
      "Role-based workflows with rigid permissions mapped to Owners, Managers, Finance, and Engineers — view only what matters to you. Real-time collaboration and messaging stay attached to project context.",
    tags: ["Real-time", "RBAC", "Collaboration"],
    gradient: "from-emerald-400 via-teal-400 to-cyan-500",
  },
  {
    title: "EASYtizen",
    tag: "Live Client Work",
    description:
      "An integrated web and mobile application for document requests and data analytics — bringing digital barangay management to residents and staff alike.",
    tags: ["Web + Mobile", "GovTech", "Data"],
    gradient: "from-amber-400 via-orange-400 to-red-500",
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
    tags: ["Bouquet"],
    gradient: "from-stone-300 via-amber-200 to-rose-300",
  },
  {
    title: "Sweets & Baked",
    tag: "Client Work",
    description: "Details coming soon.",
    tags: ["Cake"],
    gradient: "from-pink-300 via-fuchsia-300 to-purple-400",
  },
] as const;

// Extra (non-client) projects. Empty for now; add entries to show them again.
export const moreProjects: readonly {
  title: string;
  description: string;
  tags: readonly string[];
}[] = [];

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
  },
  {
    title: "Trick or Tech: The AI Dilemma",
    image: speakerPhoto,
    kicker: "Resource Speaker · Tech Talk",
    badge: "Speaker",
    description:
      "Invited as a Resource Speaker for the tech talk hosted by the CICS Department of Batangas State University — TNEU, Mabini Campus.",
    stats: [{ label: "Hosted by", value: "CICS Mabini — BatStateU TNEU" }],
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
  "Marboys Website": "https://marboys-2019.web.app/",
  "Marboys POS & Management System":
    "https://drive.google.com/file/d/1DjFJuMGMWOFGlqmzXZVtJDB9OSwXwCy9/view?usp=sharing",
  "Project Go": "/background",
  EASYtizen: "https://fir-config-6ca5c.web.app/",
  RatoPH: "https://ratophotobooth.web.app/",
  "Sweets & Baked": "https://sweets-baked.vercel.app/",
};

export const projectSites: Record<string, string> = {
  "Marboys Website": "https://marboys-2019.web.app/",
  EASYtizen: "https://fir-config-6ca5c.web.app/",
  RatoPH: "https://ratophotobooth.web.app/",
  "Sweets & Baked": "https://sweets-baked.vercel.app/",
};

export const projectPdfs: Record<string, string> = {
  "Marboys Website":
    "https://drive.google.com/file/d/10OU8cXXACVD-fhRuoX6Ig9ilDTTwkFT6/view?usp=sharing",
  "Marboys POS & Management System":
    "https://drive.google.com/file/d/1DjFJuMGMWOFGlqmzXZVtJDB9OSwXwCy9/view?usp=sharing",
};

export const certifications = [
  { title: "Certificate of Achievement – Second Prize Innovation Track", issuer: "Huawei ICT Competition", date: "Dec 2025" },
  { title: "Cybersecurity", issuer: "Asian Development Bank (ADB)", date: "Dec 2025" },
  { title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate", issuer: "Oracle", date: "Dec 2025" },
  { title: "Introduction to Data Science", issuer: "Cisco", date: "Nov 2025" },
  { title: "Science and Technology Education Program", issuer: "Pilipinas Shell Foundation, Inc.", date: "Aug 2025" },
  { title: "The Milestone Awardee", issuer: "Pilipinas Shell Foundation, Inc.", date: "Aug 2025" },
  { title: "Leadership Enhancement and Attitude Development (LEAD)", issuer: "Pilipinas Shell Foundation, Inc.", date: "Jun 2025" },
  { title: "AWS Academy Cloud Architecting", issuer: "Amazon Web Services (AWS)", date: "May 2025" },
  { title: "AWS Academy Cloud Foundations", issuer: "Amazon Web Services (AWS)", date: "Apr 2025" },
  { title: "Tech Nexus 2024: Empowering Campus Innovators", issuer: "DEVCON Philippines", date: "Dec 2024" },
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
