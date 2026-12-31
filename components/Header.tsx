"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { DISCORD_URL, GITHUB_ORG_URL } from "@/lib/site";
import { DiscordIcon, GitHubIcon, Logo, SmartLink } from "./ui";

const NAV = [
  { label: "Features", href: "/#features" },
  { label: "Privacy", href: "/#privacy" },
  { label: "Assistant", href: "/#assistant" },
  { label: "Roadmap", href: "/#roadmap" },
  { label: "Changelog", href: "/changelog" },
];

/** The bar: flat at the top of the page, a floating pill once it is scrolled. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const read = () => setScrolled(window.scrollY > 12);
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, []);

  const lifted = scrolled || open;
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 md:px-6" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div
        className={`mx-auto max-w-[1152px] rounded-[34px] border px-4 transition-[background-color,border-color,box-shadow] duration-300 md:px-6 ${
          lifted ? "border-line bg-paper/90 shadow-[0_12px_32px_-16px_rgba(28,25,23,0.3)] backdrop-blur-xl" : "border-transparent"
        }`}
      >
        <div className="flex h-[66px] items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link href="/" aria-label="Videres home" className="justify-self-start">
            <Logo />
          </Link>
          <nav aria-label="Main" className="hidden gap-8 text-[15px] font-medium lg:flex">
            {NAV.map((n) => (
              <Link key={n.label} href={n.href} className="text-ink-soft transition-colors hover:text-ink">{n.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-1 justify-self-end">
            {DISCORD_URL && (
              <SmartLink href={DISCORD_URL} aria-label="Discord" className="hidden h-11 w-11 place-items-center text-ink-soft hover:text-ink sm:grid">
                <DiscordIcon className="h-5 w-5" />
              </SmartLink>
            )}
            <SmartLink href={GITHUB_ORG_URL} aria-label="GitHub" className="hidden h-11 w-11 place-items-center text-ink-soft hover:text-ink sm:grid">
              <GitHubIcon className="h-5 w-5" />
            </SmartLink>
            <Link href="/#run" className="inline-flex h-10 items-center rounded-full bg-ink px-5 text-[14px] font-semibold text-cream transition-colors hover:bg-[#35302b] sm:ml-2">
              Get Videres
            </Link>
            <button
              type="button"
              aria-label={open ? "Close the menu" : "Open the menu"}
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen(!open)}
              className="grid h-11 w-11 place-items-center lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav id="menu" aria-label="Menu" className="flex flex-col border-t border-line py-3 lg:hidden">
            {[...NAV, { label: "GitHub", href: GITHUB_ORG_URL }].map((n) => (
              <SmartLink key={n.label} href={n.href} onClick={() => setOpen(false)} className="py-3 text-[17px] font-medium">{n.label}</SmartLink>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
