import type { SVGProps } from "react";

const f = (n: number) => Math.round(n * 10) / 10;

/** Small line-art sun with alternating long/short rays. */
export function Sun(p: SVGProps<SVGSVGElement>) {
  const rays = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    const r1 = 12;
    const r2 = i % 2 ? 19 : 23;
    return `M${f(Math.cos(a) * r1)} ${f(Math.sin(a) * r1)}L${f(Math.cos(a) * r2)} ${f(Math.sin(a) * r2)}`;
  }).join("");
  return (
    <svg viewBox="-25 -25 50 50" fill="none" aria-hidden {...p}>
      <circle r="7.5" fill="currentColor" />
      <path d={rays} stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
    </svg>
  );
}
