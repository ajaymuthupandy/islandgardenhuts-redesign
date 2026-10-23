"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { Close } from "../ui/Icons";

/** The live site's yoga-break notice, shown until the resume date passes. */
export default function NoticeBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem("igh-notice") === "1";
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- date/storage are client-only
    setShow(!dismissed && Date.now() < new Date(site.yogaResumes.until).getTime());
  }, []);

  if (!show) return null;

  return (
    <div className="relative z-[60] bg-cyan text-ink">
      <div className="wrap flex min-h-10 items-center gap-3 py-1.5 pr-[calc(var(--gutter)+2.75rem)] text-left text-[0.95rem]">
        <span>
          <span className="hidden sm:inline">Our yoga shala is taking a short break. </span>Daily yoga resumes{" "}
          <strong className="font-normal underline decoration-2 underline-offset-4">{site.yogaResumes.label}</strong>
        </span>
        <button
          onClick={() => {
            setShow(false);
            try {
              sessionStorage.setItem("igh-notice", "1");
            } catch {}
          }}
          className="absolute right-[calc(var(--gutter)-4px)] grid size-10 place-items-center rounded-full hover:bg-ink/10"
          aria-label="Dismiss notice"
        >
          <Close width={16} height={16} />
        </button>
      </div>
    </div>
  );
}
