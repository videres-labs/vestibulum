import { DISCORD_URL, GITHUB_ORG_URL } from "@/lib/site";
import { Button, Logo, SmartLink, WRAP } from "./ui";

const COLUMNS = [
  { title: "Product", links: [["Features", "/#features"], ["Advisors", "/#advisors"], ["Assistant", "/#assistant"], ["Get the app", "/#get"]] },
  { title: "Project", links: [["Principles", "/#principles"], ["Roadmap", "/#roadmap"], ["Changelog", "/changelog"]] },
  { title: "Community", links: [["GitHub", GITHUB_ORG_URL], ...(DISCORD_URL ? [["Discord", DISCORD_URL]] : [])] },
];

/** The page's last word, then its links. With [closing] false, the links alone. */
export function Footer({ closing = true }: { closing?: boolean }) {
  return (
    <footer className="bg-night text-cream">
      {closing && (
        <div className={`${WRAP} border-b border-white/10 py-20 md:py-28`}>
          <h2 className="font-display text-[clamp(38px,5.6vw,68px)] font-bold leading-[1.03] tracking-[-0.03em]">
            See your things, <em className="text-gold-soft">all of them.</em>
          </h2>
          <p className="mt-6 max-w-md text-[18px] leading-relaxed text-cream/70">
            That is what <i>vide res</i> means. Start with one account, and add the rest as you go.
          </p>
          <Button href="/#get" tone="gold" className="mt-8">Get Videres</Button>
        </div>
      )}
      <div className={`${WRAP} py-14`}>
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-cream/60">
              Open-source wealth tracking that stays on your own device.
            </p>
          </div>
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <h2 className="mb-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-gold-soft">{c.title}</h2>
              <ul>
                {c.links.map(([label, href]) => (
                  <li key={label}><SmartLink href={href} className="inline-block py-1.5 text-[15px] text-cream/70 hover:text-cream">{label}</SmartLink></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 space-y-4 border-t border-white/10 pt-8 text-[13px] leading-relaxed text-cream/45">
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
