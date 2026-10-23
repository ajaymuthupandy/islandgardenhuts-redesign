import Image from "next/image";

type Props = { tone?: "light" | "dark"; className?: string; iconSize?: number };

/** The logo: original palm/hut icon + the lettering rebuilt as live gradient text. */
export default function Wordmark({ tone = "light", className = "", iconSize = 46 }: Props) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Image
        src="/brand/icon.png"
        alt=""
        width={iconSize}
        height={Math.round(iconSize * 0.775)}
        className="shrink-0"
        preload
      />
      <span className="flex flex-col leading-[1.05] tracking-[0.14em] lowercase">
        <span className={tone === "light" ? "text-logo-light" : "text-logo"}>island garden huts</span>
        <span className={`text-[0.86em] ${tone === "light" ? "text-logo-light" : "text-logo"}`}>&amp; yoga shala</span>
      </span>
    </span>
  );
}
