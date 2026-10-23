"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
gsap.defaults({ ease: "power3.out", duration: 1 });
// don't re-layout every time the mobile address bar shows/hides
ScrollTrigger.config({ ignoreMobileResize: true });

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
// must match the `fit` variant in globals.css
export const FIT = "(min-width: 1024px) and (min-height: 720px)";
export const DESKTOP = `${FIT} and (prefers-reduced-motion: no-preference)`;

export { gsap, ScrollTrigger, SplitText, useGSAP };
