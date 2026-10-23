"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { WhatsApp } from "./Icons";

/**
 * Floating WhatsApp button. Hidden while the hero (its own CTAs) or the footer (its own contact
 * links) is on screen, so it never sits on top of the hero facts, footer icons or map controls.
 */
export default function WhatsAppFab() {
  const [hide, setHide] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("top");
    const footer = document.querySelector("footer");
    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target, e.target === hero ? e.intersectionRatio > 0.35 : e.isIntersecting));
        setHide([...seen.values()].some(Boolean));
      },
      { threshold: [0, 0.35] }
    );
    if (hero) io.observe(hero);
    if (footer) io.observe(footer);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      tabIndex={hide ? -1 : undefined}
      className={`group fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3 text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,.45)] transition-[transform,opacity] duration-400 hover:scale-105 md:right-6 md:bottom-6 md:p-3.5 ${
        hide ? "pointer-events-none translate-y-4 opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <WhatsApp width={24} height={24} className="md:size-[26px]" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap transition-[max-width,padding] duration-500 ease-soft group-hover:max-w-40 group-hover:pr-2">
        Chat with us
      </span>
    </a>
  );
}
