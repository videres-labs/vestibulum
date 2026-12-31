import { CONTRIBUTE_URL, DISCORD_URL, GITHUB_ORG_URL, INSTALL_URL, RELEASES_URL } from "@/lib/site";
import { DiscordIcon, GitHubIcon, Logo, SmartLink } from "./ui";

const COLUMNS = [
  { title: "Product", links: [["Features", "/#features"], ["Assistant", "/#assistant"], ["Roadmap", "/#roadmap"], ["Changelog", "/changelog"]] },
  { title: "Get it", links: [["Ways to run it", "/#run"], ["Installation guide", INSTALL_URL], ["Releases", RELEASES_URL]] },
  { title: "Community", links: [["GitHub", GITHUB_ORG_URL], ...(DISCORD_URL ? [["Discord", DISCORD_URL]] : []), ["Contribute", CONTRIBUTE_URL]] },
];

export function Footer() {
  return (
    <footer className="border-t border-line px-5 py-14 md:px-6">
      <div className="mx-auto max-w-[1152px]">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-ink-soft">
              Open-source wealth tracking that runs on your own machine.
            </p>
            <div className="-ml-3 mt-3 flex text-faint">
              <SmartLink href={GITHUB_ORG_URL} aria-label="GitHub" className="grid h-11 w-11 place-items-center hover:text-ink"><GitHubIcon className="h-5 w-5" /></SmartLink>
              {DISCORD_URL && <SmartLink href={DISCORD_URL} aria-label="Discord" className="grid h-11 w-11 place-items-center hover:text-ink"><DiscordIcon className="h-5 w-5" /></SmartLink>}
            </div>
          </div>
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <h2 className="mb-3 text-[15px] font-semibold">{c.title}</h2>
              <ul>
                {c.links.map(([label, href]) => (
                  <li key={label}><SmartLink href={href} className="inline-block py-1.5 text-[15px] text-ink-soft hover:text-ink">{label}</SmartLink></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 space-y-4 border-t border-line pt-8 text-[13px] leading-relaxed text-faint">
          <p>
            Videres&apos;s dashboards, insights, assistant and reports include narrative analysis
            produced by an AI model and are provided for informational and educational purposes
            only. Tax figures are estimates, not a tax return. Backtests and projections are
            simulations, net of trading costs only. Nothing on this site or in the software
            constitutes investment, tax, or legal advice, or a personalised recommendation under
            MiFID II. Past performance and simulated results are not indicative of future results.
            Always verify figures independently and consult a licensed professional before making
            financial decisions.
          </p>
          <p>© {new Date().getFullYear()} Matteo Piacentini · Open source under the GNU AGPL v3</p>
        </div>
      </div>
    </footer>
  );
}
