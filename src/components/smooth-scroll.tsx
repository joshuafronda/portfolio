"use client";

import ReactLenis from "lenis/react";
import React from "react";

// Global smooth scrolling — Skiper UI's card-stack scroll effect (skiper16)
// is built to run inside a Lenis root, so it's provided once here.
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return <ReactLenis root>{children}</ReactLenis>;
}
