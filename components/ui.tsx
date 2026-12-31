import { ArrowRight } from "lucide-react";
import Link from "next/link";

/** The page's column: every band is full width, its content this wide. */
export const WRAP = "mx-auto w-full max-w-[1200px] px-5 md:px-8";

// ─── Text ──────────────────────────────────────────────────────────────────────

/** A section's label, with the gold rule the app's own have. */
export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-5 flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.14em] ${light ? "text-gold-soft" : "text-gold-dark"}`}>
      <span className="h-px w-6 bg-gold" aria-hidden />
      {children}
    </p>
  );
}

export function Heading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`font-display text-[clamp(30px,3.8vw,46px)] font-bold leading-[1.08] tracking-[-0.02em] text-balance ${className}`}>
      {children}
    </h2>
  );
}

export function Lede({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`mt-5 max-w-xl text-[17px] leading-relaxed ${light ? "text-cream/70" : "text-ink-soft"}`}>{children}</p>;
}

/** A list whose marks are gold arrows, as the changelog's are. */
export function Arrows({ items, light = false, className = "" }: { items: string[]; light?: boolean; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className={`flex gap-3 text-[16px] leading-snug ${light ? "text-cream/80" : "text-ink-soft"}`}>
          <span className="text-gold" aria-hidden>→</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

// ─── Links ─────────────────────────────────────────────────────────────────────

/** A link: within the site through Next, out of it in a new tab. */
export function SmartLink({ href, children, className, ...rest }: React.ComponentProps<"a"> & { href: string }) {
  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>{children}</a>
  ) : (
    <Link href={href} className={className} {...rest}>{children}</Link>
  );
}

const BUTTON = {
  gold: "bg-gold text-ink hover:bg-gold-soft",
  dark: "bg-ink text-cream hover:bg-[#35302b]",
  line: "border border-ink/25 text-ink hover:border-ink",
  lineLight: "border border-white/25 text-cream hover:border-white/60",
};

/** Almost square, as the app's buttons are. */
export function Button({ href, children, tone = "dark", className = "" }: {
  href: string;
  children: React.ReactNode;
  tone?: keyof typeof BUTTON;
  className?: string;
}) {
  return (
    <SmartLink
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[3px] px-6 text-[15px] font-semibold transition-colors ${BUTTON[tone]} ${className}`}
    >
      {children}
    </SmartLink>
  );
}

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <SmartLink href={href} className="group inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-gold-dark transition-colors hover:text-ink">
      {children} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </SmartLink>
  );
}

// ─── Marks ─────────────────────────────────────────────────────────────────────

/** Videres' mark, the app's icon: an eye between two brackets on its dark tile. */
export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 1024 1024" className="h-9 w-9" aria-hidden>
        <rect width="1024" height="1024" rx="232" fill="#1F1A16" />
        <g transform="translate(152 152) scale(3.6)" fill="none">
          <path d="M66 58 L32 91 Q24 100 32 109 L66 142 M134 58 L168 91 Q176 100 168 109 L134 142" stroke="#F4EFE6" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M100 78 A22 22 0 0 1 103.105 121.780" stroke="#B4532A" strokeWidth="18" />
          <path d="M97.123 121.811 A22 22 0 0 1 95.796 78.405" stroke="#6E8B88" strokeWidth="18" />
        </g>
      </svg>
      <span className="font-display text-[21px] font-bold tracking-[-0.02em]">Videres</span>
    </span>
  );
}

// Brand marks, drawn here: lucide no longer ships them.
export function GitHubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function DiscordIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.32 4.37A19.8 19.8 0 0 0 15.4 2.85a.07.07 0 0 0-.08.04c-.21.38-.45.87-.61 1.25a18.3 18.3 0 0 0-5.49 0 12.6 12.6 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.7 19.7 0 0 0-4.92 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-2a.08.08 0 0 0-.04-.1 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1-.01-.13l.37-.29a.07.07 0 0 1 .08-.01c3.93 1.8 8.18 1.8 12.07 0a.07.07 0 0 1 .08.01l.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.9a.08.08 0 0 0-.04.1c.36.7.77 1.37 1.23 2a.08.08 0 0 0 .08.03 19.8 19.8 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.67-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.09-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.33-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.15-1.09-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.33-.95 2.42-2.16 2.42Z" />
    </svg>
  );
}

