import type { ReactNode } from "react";
import { ArrowUpRight } from "./Icons";

type Variant = "cyan" | "light" | "dark" | "ghost-light" | "ghost-dark";

const styles: Record<Variant, [string, string]> = {
  cyan: ["bg-cyan text-ink hover:bg-cyan-soft", "bg-ink text-cyan"],
  light: ["bg-sand text-ink hover:bg-white", "bg-ink text-sand"],
  dark: ["bg-ink text-sand hover:bg-ink-3", "bg-cyan text-ink"],
  "ghost-light": ["border border-white/40 text-white hover:bg-white hover:text-ink", "bg-white/15"],
  "ghost-dark": ["border border-ink/25 text-ink hover:bg-ink hover:text-sand", "bg-ink/10"],
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  icon?: ReactNode;
  className?: string;
};

/** Pill link-button, as on the original site. */
export default function Button({ href, children, variant = "cyan", external, icon, className = "" }: Props) {
  const ext = external ?? href.startsWith("http");
  return (
    <a
      href={href}
     
      {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex min-h-13 items-center gap-3 rounded-full py-2 pr-2 pl-6 text-[1.05rem] tracking-wide transition-colors duration-300 ${styles[variant][0]} ${className}`}
    >
      <span>{children}</span>
      <span className={`grid size-9 place-items-center rounded-full transition-transform duration-500 ease-soft group-hover:rotate-45 ${styles[variant][1]}`}>
        {icon ?? <ArrowUpRight width={18} height={18} />}
      </span>
    </a>
  );
}
