import type { Metadata } from "next";
import { Geist } from "next/font/google";

import { SiteFloatingNav } from "@/components/site/site-floating-nav";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Joshua Fronda - Developer",
  description: "Full-stack developer portfolio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body>
        {children}
        <SiteFloatingNav />
      </body>
    </html>
  );
}
