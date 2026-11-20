import Link from "next/link";
import { ArrowRight, BookOpen, Building2, Landmark, LineChart, MessageSquareText, Users, Wallet } from "lucide-react";
import { ROADMAP } from "@/content/roadmap";
import { formatDate, type ChangelogEntry } from "@/lib/changelog";
import { CONTRIBUTE_URL, DISCORD_URL, GITHUB_ORG_URL, INSTALL_URL } from "@/lib/site";
import HeroProductCard from "./HeroProductCard";
import { DiscordIcon, Eyebrow, ExternalLink, GitHubIcon, Heading } from "./ui";

// ─── HERO ──────────────────────────────────────────────────────────────────────

const HERO_FACTS = [
  { num: "40 yrs", label: "of prices behind every backtest" },
  { num: "3", label: "real crises in every stress test" },
  { num: "10,000", label: "scenarios in every projection" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        className="absolute pointer-events-none -top-[100px] -right-[100px] w-[600px] h-[600px] blur-[20px]"
        style={{ background: "radial-gradient(circle, rgba(196,154,60,0.16) 0%, transparent 70%)" }}
      />
      <div className="relative max-w-7xl mx-auto px-4 md:px-10 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <Eyebrow>Open source · Self-hosted</Eyebrow>
          <h1 className="font-display text-[clamp(36px,4.8vw,60px)] font-black leading-[1.05] tracking-tight mb-6">
            All of your wealth,<br />
            in one place,<br />
            <em className="italic text-gold-dark">understood.</em>
          </h1>
          <p className="text-[16px] font-light leading-[1.7] max-w-md mb-3 text-ink-soft">
            Portfolios, bank accounts and property in one view, analysed the way a professional
            would.
          </p>
          <p className="text-[15px] font-light leading-[1.7] max-w-md mb-9 text-muted">
            Free and open source. It runs on your own machine, with an AI assistant on the model you
            choose that only quotes your real figures.
          </p>

          <div className="flex items-center gap-3 mb-12 flex-wrap">
            <ExternalLink
              href={INSTALL_URL}
              className="flex items-center gap-2 text-[13px] font-semibold px-6 py-3.5 rounded-[3px] bg-ink text-[#fafaf9] hover:bg-[#2a2820] transition-colors"
            >
              Install it <ArrowRight className="w-4 h-4" />
            </ExternalLink>
            <ExternalLink
              href={GITHUB_ORG_URL}
              className="flex items-center gap-2 text-[13px] font-semibold px-5 py-3.5 rounded-[3px] border border-line text-ink hover:border-ink transition-colors"
            >
              <GitHubIcon /> Source
            </ExternalLink>
            {DISCORD_URL && (
              <ExternalLink
                href={DISCORD_URL}
                className="flex items-center gap-2 text-[13px] font-semibold px-5 py-3.5 rounded-[3px] border border-line text-ink hover:border-ink transition-colors"
              >
                <DiscordIcon /> Discord
              </ExternalLink>
            )}
          </div>

          <div className="flex pt-7 border-t border-line max-w-md">
            {HERO_FACTS.map((s, i) => (
              <div key={s.num} className={`flex-1 ${i > 0 ? "pl-4 border-l border-line" : ""} pr-2`}>
                <div className="font-display text-[22px] font-bold leading-none mb-1.5">{s.num}</div>
                <div className="text-[10px] leading-snug text-faint">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <HeroProductCard />
      </div>
    </section>
  );
}

// ─── WHAT IT DOES ──────────────────────────────────────────────────────────────

const AREAS = [
  {
    icon: LineChart,
    title: "Investment portfolios",
    lead: "Import your broker's file once; the AI maps the columns and remembers the layout.",
    points: [
      "Returns by horizon, drawdowns, monthly heatmap",
      "Risk model, efficient frontier, stress tests",
      "Commissions and the implicit bid-ask cost of every trade",
      "Dividends, realised P&L, Italian capital-gains estimate",
    ],
  },
  {
    icon: Wallet,
    title: "Cash & spending",
    lead: "Accounts, cards, savings and crypto wallets, by hand, from a statement or through read-only open banking.",
    points: [
      "Categories that learn from your corrections",
      "Monthly budgets with a pace line to today",
      "Recurring payments and what subscriptions cost a year",
      "Transfers between your own wallets recognised",
    ],
  },
  {
    icon: Building2,
    title: "Real estate",
    lead: "A full property ledger: mortgages, rents, Italian taxes and the market in your zone.",
    points: [
      "Equity, loan-to-value, yield and cash flow per property",
      "Amortisation, early-repayment and refinancing simulators",
      "IMU, rental tax in both regimes, capital gain on a sale",
      "Official OMI prices for your zone",
    ],
  },
];

const TOOLS = [
  {
    icon: BookOpen,
    title: "Strategies & backtests",
    body: "Target weights plus a rebalancing rule, tested on up to 40 years of real prices. Adopt one and get drift alerts with the orders worked out.",
  },
  {
    icon: Landmark,
    title: "Every tax of the year",
    body: "Capital gains, property taxes, stamp duty, IVAFE and IVIE in one page, with the instalments and their F24 codes. An estimate to plan with.",
  },
  {
    icon: MessageSquareText,
    title: "AI assistant & reports",
    body: "Ask about your money in plain language. Every figure comes from a tool that read your data; the model never calculates and never advises.",
  },
  {
    icon: Users,
    title: "Advisors",
    body: "Write your Investment Policy Statement and work with an advisor verified against the Italian OCF register, in a chat kept as MiFID II requires.",
  },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 border-b border-line py-24 bg-paper">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <Eyebrow>What it does</Eyebrow>
        <Heading>Three worlds you own.<br />One picture of them.</Heading>
        <p className="mt-3 mb-14 text-[14px] font-light max-w-lg text-muted">
          Each is a complete tool on its own. Together they add up to one net worth, in your
          currency, revalued every day.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 border border-line rounded-sm divide-y md:divide-y-0 md:divide-x divide-line">
          {AREAS.map((a) => (
            <div key={a.title} className="p-8 bg-cream">
              <a.icon className="w-5 h-5 text-gold mb-5" strokeWidth={1.5} />
              <h3 className="font-display text-[20px] font-bold tracking-tight mb-2">{a.title}</h3>
              <p className="text-[13px] leading-[1.7] text-muted mb-5">{a.lead}</p>
              <ul className="flex flex-col gap-2">
                {a.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-[12.5px] leading-snug text-ink-soft">
                    <span className="shrink-0 text-[11px] mt-0.5 text-gold">→</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-sm overflow-hidden">
          {TOOLS.map((t) => (
            <div key={t.title} className="p-6 bg-paper">
              <t.icon className="w-4 h-4 text-gold-dark mb-4" strokeWidth={1.5} />
              <h3 className="text-[14px] font-semibold mb-2">{t.title}</h3>
              <p className="text-[12.5px] leading-[1.65] text-muted">{t.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── INSTALL ───────────────────────────────────────────────────────────────────

const STEPS = [
  { n: "01", title: "Download", body: "One folder from the latest release: the compose file and two scripts. No repository to clone, nothing to build." },
  { n: "02", title: "Initialise", body: "bin/init generates every secret, and picks the AI's model if you want one: a local one through Ollama, or OpenAI, Gemini or any compatible server." },
  { n: "03", title: "Start", body: "docker compose up -d. The platform, its database, storage and authentication come up on one machine in a few minutes." },
  { n: "04", title: "Sign in", body: "bin/add-user makes your account. Open the platform in your browser and bring your data in." },
];

export function Install() {
  return (
    <section id="install" className="scroll-mt-20 border-b border-line py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <Eyebrow>Run it yourself</Eyebrow>
        <Heading>Your machine,<br />your data.</Heading>
        <p className="mt-3 mb-14 text-[14px] font-light max-w-lg text-muted">
          There is no hosted service to sign up to. You install PortfoliAI with Docker on a
          computer or a server of your own, and your records stay in your database.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((s) => (
            <div key={s.n}>
              <div className="font-display text-[34px] font-black leading-none text-gold/40 mb-3">{s.n}</div>
              <h3 className="text-[15px] font-semibold mb-2">{s.title}</h3>
              <p className="text-[13px] leading-[1.65] text-muted">{s.body}</p>
            </div>
          ))}
        </div>
        <ExternalLink
          href={INSTALL_URL}
          className="mt-12 inline-flex items-center gap-2 text-[13px] font-semibold text-gold-dark hover:text-ink transition-colors"
        >
          Read the installation guide <ArrowRight className="w-4 h-4" />
        </ExternalLink>
      </div>
    </section>
  );
}

// ─── PRINCIPLES ────────────────────────────────────────────────────────────────

const PRINCIPLES = [
  { title: "Numbers from your data only", body: "Every figure the assistant quotes comes from a tool reading your records. The model never adds, converts or estimates a number itself." },
  { title: "Analysis, never advice", body: "PortfoliAI tells you what is happening. What to do about it is yours, or your advisor's. Ask it what to buy and it points you to a licensed professional." },
  { title: "A source on every fact", body: "Instrument profiles cite ESMA, the SEC, issuer documents and Wikipedia field by field. Market statistics show the method they were computed with." },
  { title: "Read-only access to your bank", body: "Open banking under PSD2, with a consent you renew. Only the last four digits of your IBAN are kept. Nothing is ever moved or paid from here." },
  { title: "Your data stays yours", body: "It lives on your machine. No account with us, no sale of data, no advertising. Delete an account and every service erases what it holds." },
  { title: "Open to read and change", body: "Every line is published under the Apache License 2.0. Read how a figure is computed, run it, change it, and send the change back." },
];

export function Principles() {
  return (
    <section id="principles" className="scroll-mt-20 border-b border-line py-24 bg-paper">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <Eyebrow>Principles</Eyebrow>
        <Heading>Six rules<br />we don&apos;t bend.</Heading>
        <p className="mt-3 mb-14 text-[14px] font-light max-w-md text-muted">
          Money software earns trust slowly. These are written into the code, and the code is
          there to check.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-sm overflow-hidden">
          {PRINCIPLES.map((p, i) => (
            <div key={p.title} className="p-7 bg-cream">
              <div className="text-[11px] font-semibold text-gold-dark mb-3">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="font-display text-[17px] font-bold tracking-tight mb-2">{p.title}</h3>
              <p className="text-[13px] leading-[1.65] text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── ROADMAP ───────────────────────────────────────────────────────────────────

export function Roadmap() {
  return (
    <section id="roadmap" className="scroll-mt-20 border-b border-white/5 py-24 bg-night">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <Eyebrow light>Roadmap</Eyebrow>
        <Heading light>Where it is,<br />where it&apos;s going.</Heading>
        <p className="mt-3 mb-14 text-[14px] font-light max-w-lg text-white/40">
          A direction, not a schedule. Ideas and requests are welcome on Discord and in the GitHub
          issues.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px rounded-sm overflow-hidden border border-white/10 bg-white/10">
          {ROADMAP.map((s) => (
            <div key={s.label} className={`p-8 ${s.current ? "bg-[#1a1814]" : "bg-night"}`}>
              <span
                className={`inline-block text-[10px] font-semibold tracking-[0.12em] uppercase px-2 py-0.5 rounded-sm mb-5 ${
                  s.current ? "bg-gold text-ink" : "border border-white/15 text-white/50"
                }`}
              >
                {s.label}
              </span>
              <h3 className="font-display text-[20px] font-bold tracking-tight mb-5 text-white">{s.title}</h3>
              <ul className="flex flex-col gap-2.5">
                {s.items.map((it) => (
                  <li key={it} className={`flex items-start gap-2 text-[12.5px] leading-snug ${s.current ? "text-white/60" : "text-white/45"}`}>
                    <span className="shrink-0 mt-0.5 text-[11px] text-gold/60">→</span>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CHANGELOG ─────────────────────────────────────────────────────────────────

export function ChangelogEntryCard({ entry, linked = false }: { entry: ChangelogEntry; linked?: boolean }) {
  return (
    <article id={entry.slug} className="scroll-mt-24 grid grid-cols-1 md:grid-cols-[180px_1fr] gap-2 md:gap-8 py-8 border-t border-line first:border-t-0">
      <div className="flex md:flex-col gap-3 md:gap-2 items-baseline md:items-start">
        <time dateTime={entry.date} className="text-[12px] font-medium text-gold-dark">{formatDate(entry.date)}</time>
        {entry.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {entry.tags.map((t) => (
              <span key={t} className="text-[10px] uppercase tracking-[0.08em] px-1.5 py-0.5 rounded-sm border border-line text-faint">{t}</span>
            ))}
          </div>
        )}
      </div>
      <div>
        <h3 className="font-display text-[20px] font-bold tracking-tight mb-3">
          {linked ? <Link href={`/changelog#${entry.slug}`} className="hover:text-gold-dark transition-colors">{entry.title}</Link> : entry.title}
        </h3>
        <div className="prose-entry text-[14px] leading-[1.7] text-ink-soft" dangerouslySetInnerHTML={{ __html: entry.html }} />
      </div>
    </article>
  );
}

export function ChangelogPreview({ entries }: { entries: ChangelogEntry[] }) {
  return (
    <section id="changelog" className="scroll-mt-20 border-b border-line py-24">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <Eyebrow>Changelog</Eyebrow>
        <Heading>What&apos;s new.</Heading>
        <p className="mt-3 mb-10 text-[14px] font-light max-w-lg text-muted">
          The latest changes to the platform. Each release&apos;s images are on GitHub.
        </p>
        {entries.length === 0 ? (
          <p className="text-[14px] text-muted">Nothing here yet.</p>
        ) : (
          <div>
            {entries.map((e) => (
              <ChangelogEntryCard key={e.slug} entry={e} linked />
            ))}
          </div>
        )}
        <Link href="/changelog" className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-gold-dark hover:text-ink transition-colors">
          The full changelog <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}

// ─── COMMUNITY ─────────────────────────────────────────────────────────────────

export function Community() {
  const cards = [
    {
      icon: GitHubIcon,
      title: "GitHub",
      body: "The code of every service, the web app and the mobile app. Issues, discussions and releases live there.",
      cta: "portfoliai-labs",
      href: GITHUB_ORG_URL,
    },
    ...(DISCORD_URL
      ? [{
          icon: DiscordIcon,
          title: "Discord",
          body: "Ask for help installing it, talk about features, and hear about releases first.",
          cta: "Join the server",
          href: DISCORD_URL,
        }]
      : []),
    {
      icon: BookOpen,
      title: "Contribute",
      body: "How the services fit together, the conventions they follow and how to run them all for development.",
      cta: "Start with forum",
      href: CONTRIBUTE_URL,
    },
  ];

  return (
    <section id="community" className="scroll-mt-20 py-24 bg-paper">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <Eyebrow>Community</Eyebrow>
        <Heading>Built in the open.</Heading>
        <p className="mt-3 mb-14 text-[14px] font-light max-w-lg text-muted">
          Questions, bug reports, ideas and pull requests are all welcome.
        </p>
        <div className={`grid grid-cols-1 ${cards.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"} gap-4`}>
          {cards.map((c) => (
            <ExternalLink
              key={c.title}
              href={c.href}
              className="group p-8 rounded-sm border border-line bg-cream hover:border-ink transition-colors flex flex-col"
            >
              <c.icon className="w-6 h-6 text-ink mb-5" />
              <h3 className="font-display text-[20px] font-bold tracking-tight mb-2">{c.title}</h3>
              <p className="text-[13px] leading-[1.65] text-muted mb-6 flex-1">{c.body}</p>
              <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-gold-dark group-hover:text-ink transition-colors">
                {c.cta} <ArrowRight className="w-4 h-4" />
              </span>
            </ExternalLink>
          ))}
        </div>
      </div>
    </section>
  );
}
