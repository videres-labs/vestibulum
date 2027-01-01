"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { DISCORD_URL, GITHUB_ORG_URL } from "@/lib/site";
import { DiscordIcon, GitHubIcon, Logo, SmartLink, WRAP } from "./ui";

const NAV = [
  { label: "Features", href: "/#features" },
  { label: "Advisors", href: "/#advisors" },
  { label: "Principles", href: "/#principles" },
  { label: "Assistant", href: "/#assistant" },
  { label: "Roadmap", href: "/#roadmap" },
  { label: "Changelog", href: "/changelog" },
];

/** The bar, dark as the app's own side bar. */
export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b border-white/10 bg-ink/95 text-cream backdrop-blur"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className={`${WRAP} flex h-16 items-center justify-between gap-6`}>
        <Link href="/" aria-label="Videres home">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden gap-7 text-[14px] font-medium lg:flex">
          {NAV.map((n) => (
            <Link key={n.label} href={n.href} className="text-cream/70 transition-colors hover:text-cream">{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          {DISCORD_URL && (
            <SmartLink href={DISCORD_URL} aria-label="Discord" className="hidden h-11 w-11 place-items-center text-cream/70 hover:text-cream sm:grid">
              <DiscordIcon className="h-5 w-5" />
            </SmartLink>
          )}
          <SmartLink href={GITHUB_ORG_URL} aria-label="GitHub" className="hidden h-11 w-11 place-items-center text-cream/70 hover:text-cream sm:grid">
            <GitHubIcon className="h-5 w-5" />
          </SmartLink>
          <Link href="/#get" className="inline-flex h-10 items-center rounded-[3px] bg-gold px-4 text-[14px] font-semibold text-ink transition-colors hover:bg-gold-soft sm:ml-2">
            Get Videres
          </Link>
          <button
            type="button"
            aria-label={open ? "Close the menu" : "Open the menu"}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
            className="-mr-2 grid h-11 w-11 place-items-center lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu" aria-label="Menu" className={`${WRAP} flex flex-col border-t border-white/10 py-3 lg:hidden`}>
          {[...NAV, ...(DISCORD_URL ? [{ label: "Discord", href: DISCORD_URL }] : []), { label: "GitHub", href: GITHUB_ORG_URL }].map((n) => (
            <SmartLink key={n.label} href={n.href} onClick={() => setOpen(false)} className="py-3 text-[17px] font-medium">{n.label}</SmartLink>
          ))}
        </nav>
      )}
    </header>
  );
}
