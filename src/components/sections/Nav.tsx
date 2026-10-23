"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { nav, site } from "@/data/site";
import Wordmark from "../ui/Wordmark";
import { ArrowUpRight, Close, Instagram, WhatsApp } from "../ui/Icons";
import { gsap, ScrollTrigger, useGSAP, FIT } from "@/lib/gsap";

export default function Nav({ notice }: { notice?: ReactNode }) {
  const bar = useRef<HTMLElement>(null);
  const links = useRef<HTMLElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const noticeRef = useRef<HTMLDivElement>(null);
  const [solid, setSolid] = useState(false);
  // phones/tablets/short screens: the notice bar slides away once you scroll, leaving a 72px header
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);

  // solid once the hero is behind us; compact (notice hidden) once scrolled on non-fit screens
  useEffect(() => {
    const fit = window.matchMedia(FIT);
    const onScroll = () => {
      setSolid(window.scrollY > window.innerHeight * 0.6);
      setCompact(!fit.matches && window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    fit.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      fit.removeEventListener("change", onScroll);
    };
  }, []);

  // publish the visible header height so sections (and nav jumps) reserve exactly that space.
  // On fit screens the notice never collapses, so section sizes don't shift while scrolling.
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    let last = 0;
    let t: ReturnType<typeof setTimeout>;
    const publish = () => {
      const noticeH = noticeRef.current?.offsetHeight ?? 0;
      el.style.setProperty("--notice-h", `${noticeH}px`);
      const h = Math.round(el.offsetHeight - (compact ? noticeH : 0));
      if (h === last) return;
      last = h;
      document.documentElement.style.setProperty("--header-h", `${h}px`);
      clearTimeout(t);
      t = setTimeout(() => ScrollTrigger.refresh(), 120);
    };
    const ro = new ResizeObserver(publish);
    ro.observe(el);
    publish();
    return () => {
      ro.disconnect();
      clearTimeout(t);
    };
  }, [compact]);

  // scroll-spy: whichever nav section crosses the middle of the screen is "active".
  // Re-measured on every change so instant jumps (End key, long nav jumps) never leave a stale highlight.
  useEffect(() => {
    const sections = nav.map((n) => document.getElementById(n.href.slice(1))).filter((s): s is HTMLElement => !!s);
    const footer = document.querySelector("footer");
    const update = () => {
      const mid = window.innerHeight / 2;
      const hit = sections.find((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= mid && r.bottom > mid;
      });
      setActive(hit ? hit.id : null);
    };
    const io = new IntersectionObserver(update, { rootMargin: "-50% 0px -50% 0px" });
    sections.forEach((s) => io.observe(s));
    if (footer) io.observe(footer);
    return () => io.disconnect();
  }, []);

  // slide the highlight pill under the active link
  useEffect(() => {
    const p = pill.current;
    const wrap = links.current;
    if (!p || !wrap) return;
    const a = active ? wrap.querySelector<HTMLElement>(`a[href="#${active}"]`) : null;
    if (!a) {
      gsap.to(p, { autoAlpha: 0, duration: 0.3 });
      return;
    }
    gsap.to(p, { x: a.offsetLeft, width: a.offsetWidth, autoAlpha: 1, duration: 0.5, ease: "power3.out" });
  }, [active]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  useGSAP(
    () => {
      if (!open) return;
      gsap.fromTo("[data-menu-item]", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.8, delay: 0.15 });
    },
    { dependencies: [open], scope: menu }
  );

  return (
    <>
      <header
        ref={bar}
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-soft ${
          compact ? "[transform:translateY(calc(-1*var(--notice-h,0px)))]" : ""
        }`}
      >
        <div ref={noticeRef}>{notice}</div>
        <div className={`transition-colors duration-500 ${solid ? "bg-ink shadow-[0_1px_0_rgba(255,255,255,.06)]" : "bg-gradient-to-b from-ink/60 to-transparent"}`}>
          <div className="wrap flex h-[72px] items-center justify-between gap-6">
            <a href="#top" className="text-[1.05rem] md:text-[1.15rem]" aria-label={site.name}>
              <Wordmark iconSize={44} />
            </a>

            <nav ref={links} className="relative hidden items-center gap-1 lg:flex" aria-label="Main">
              <span ref={pill} aria-hidden className="invisible absolute top-0 left-0 h-full rounded-full bg-white/10 opacity-0" />
              {nav.map((n) => {
                const on = active === n.href.slice(1);
                return (
                  <a
                    key={n.href}
                    href={n.href}
                    onClick={() => setActive(n.href.slice(1))}
                    aria-current={on ? "true" : undefined}
                    className={`relative rounded-full px-4 py-2 text-[1.05rem] tracking-wide transition-colors duration-300 ${
                      on ? "text-cyan" : "text-white/85 hover:text-cyan"
                    }`}
                  >
                    {n.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden min-h-11 items-center gap-2 rounded-full bg-cyan px-5 text-ink transition-colors hover:bg-cyan-soft sm:inline-flex"
              >
                Book now <ArrowUpRight width={16} height={16} />
              </a>
              <button
                onClick={() => setOpen(true)}
                className="grid size-11 place-items-center rounded-full bg-white/10 text-white lg:hidden"
                aria-label="Open menu"
                aria-expanded={open}
              >
                <span className="flex w-5 flex-col gap-1.5">
                  <span className="h-0.5 w-full rounded bg-current" />
                  <span className="h-0.5 w-3/4 rounded bg-current" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <div
        ref={menu}
        className={`fixed inset-0 z-[70] flex flex-col bg-ink text-sand transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="wrap flex h-[72px] items-center justify-between">
          <Wordmark iconSize={44} className="text-[1.05rem]" />
          <button onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full bg-white/10" aria-label="Close menu">
            <Close />
          </button>
        </div>
        <nav className="wrap flex flex-1 flex-col justify-center gap-1" aria-label="Mobile">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              data-menu-item
              onClick={() => setOpen(false)}
              className={`border-b border-white/10 py-3 text-[2.6rem] lowercase leading-tight tracking-wider ${
                active === n.href.slice(1) ? "text-cyan" : "text-logo-light"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="wrap flex flex-wrap gap-3 pb-8" data-menu-item>
          <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-12 flex-1 items-center justify-center rounded-full bg-cyan text-ink">
            Book your villa
          </a>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="grid size-12 place-items-center rounded-full bg-white/10" aria-label="WhatsApp">
            <WhatsApp />
          </a>
          <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="grid size-12 place-items-center rounded-full bg-white/10" aria-label="Instagram">
            <Instagram />
          </a>
        </div>
      </div>
    </>
  );
}
