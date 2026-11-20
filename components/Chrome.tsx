import Link from "next/link";
import { CONTRIBUTE_URL, DISCORD_URL, GITHUB_ORG_URL, INSTALL_URL, RELEASES_URL } from "@/lib/site";
import { ExternalLink, GitHubIcon, Logo } from "./ui";

const NAV = [
  { label: "What it does", href: "/#features" },
  { label: "Principles", href: "/#principles" },
  { label: "Roadmap", href: "/#roadmap" },
  { label: "Changelog", href: "/changelog" },
  { label: "Community", href: "/#community" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#e7e5e0] bg-[rgba(250,248,242,0.94)] backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-4 flex justify-between items-center gap-4">
        <Link href="/" aria-label="PortfoliAI home">
          <Logo />
        </Link>

        <nav className="hidden md:flex gap-6 text-[12px] uppercase tracking-[0.06em]">
          {NAV.map((item) => (
            <Link key={item.label} href={item.href} className="text-muted hover:text-ink transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>

        <ExternalLink
          href={GITHUB_ORG_URL}
          className="flex items-center gap-2 text-[12px] font-semibold px-4 py-2.5 rounded-[3px] uppercase tracking-[0.05em] bg-ink text-[#fafaf9] hover:bg-[#292524] transition-colors"
        >
          <GitHubIcon className="w-4 h-4" /> GitHub
        </ExternalLink>
      </div>
    </header>
  );
}

export function Footer() {
  const links = [
    { label: "GitHub", href: GITHUB_ORG_URL },
    ...(DISCORD_URL ? [{ label: "Discord", href: DISCORD_URL }] : []),
    { label: "Install", href: INSTALL_URL },
    { label: "Releases", href: RELEASES_URL },
    { label: "Contribute", href: CONTRIBUTE_URL },
  ];

  return (
    <footer className="bg-night border-t border-white/5 py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <Logo light />
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <Link href="/changelog" className="text-[11px] uppercase tracking-wider text-white/40 hover:text-white/70 transition-colors">
            Changelog
          </Link>
          {links.map((l) => (
            <ExternalLink key={l.label} href={l.href} className="text-[11px] uppercase tracking-wider text-white/40 hover:text-white/70 transition-colors">
              {l.label}
            </ExternalLink>
          ))}
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 md:px-6 mt-8 pt-6 border-t border-white/5 flex flex-col gap-3">
        <p className="text-[11px] uppercase tracking-wider text-white/30">
          © {new Date().getFullYear()} Matteo Piacentini · Open source under the Apache License 2.0
        </p>
        <p className="text-[11px] leading-relaxed text-white/30">
          PortfoliAI&apos;s dashboards, insights, assistant and reports include narrative analysis
          produced by an AI model and are provided for informational and educational purposes
          only. Tax figures are estimates, not a tax return. Backtests and projections are
          simulations, net of trading costs only. Nothing on this site or in the software
          constitutes investment, tax, or legal advice, or a personalised recommendation under
          MiFID II. Past performance and simulated results are not indicative of future results.
          Always verify figures independently and consult a licensed professional before making
          financial decisions.
        </p>
      </div>
    </footer>
  );
}
