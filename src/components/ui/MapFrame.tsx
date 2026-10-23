"use client";

import { useEffect, useRef, useState } from "react";
import { Pin } from "./Icons";

/**
 * Google Maps embed that starts loading well before it's on screen (or shortly after
 * page load), so a nav jump to #visit lands on a ready map. Until the iframe has loaded,
 * a branded placeholder shows instead of Google's grey loading state.
 */
export default function MapFrame({ src, title, className = "" }: { src: string; title: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const go = () => setLoad(true);
    const io = new IntersectionObserver((e) => e[0].isIntersecting && go(), { rootMargin: "200% 0px" });
    io.observe(el);
    const idle = window.setTimeout(go, 3500);
    return () => {
      io.disconnect();
      window.clearTimeout(idle);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      <div
        aria-hidden
        className={`absolute inset-0 grid place-items-center transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`}
      >
        <span className="flex flex-col items-center gap-2 text-teal">
          <Pin width={34} height={34} className="animate-bounce" />
          <span className="text-[0.95rem] text-muted">Jungutbatu, Nusa Lembongan</span>
        </span>
      </div>
      {load && (
        <iframe
          src={src}
          title={title}
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setReady(true)}
          className={`absolute inset-0 size-full border-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
