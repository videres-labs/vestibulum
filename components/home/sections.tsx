import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ROADMAP } from "@/content/roadmap";
import { formatDate, type ChangelogEntry } from "@/lib/changelog";
import { APP_DOWNLOAD_URL, GITHUB_ORG_URL } from "@/lib/site";
import { ArrowLink, Arrows, Button, Eyebrow, GitHubIcon, Heading, Lede, WRAP } from "../ui";
import { WindowScene } from "./WindowScene";

const BAND = `${WRAP} py-20 md:py-28`;

// ─── THE THREE WORLDS ──────────────────────────────────────────────────────────

const WORLDS = [
  {
    title: "Investment portfolios",
    text: "Type your trades in, or import your broker's export. The app works out the rest.",
    points: [
      "Performance net of costs, against a benchmark",
      "Allocation, risk and factor exposures",
      "Profit and loss by year, and what trading cost you",
      "Strategies to backtest, adopt and follow for drift",
    ],
    image: "card-investments",
    height: 909,
    glow: "#2F6FDB",
  },
  {
    title: "Cash & spending",
    text: "Accounts, cards and savings from their statements, and on-chain addresses you only watch.",
    points: [
      "Every movement in a category, yours to correct",
      "Monthly budgets, and the payments still to come",
      "Transfers between your own wallets suggested, never linked for you",
      "Rules that tell you when something needs a look",
    ],
    image: "card-spending",
    height: 1010,
    glow: "#C49A3C",
  },
  {
    title: "Real estate",
    text: "A ledger for each property: what it is worth, what it costs and what it brings in.",
    points: [
      "Equity, loan-to-value, yield and cash flow",
      "Mortgages, leases and the rent as it comes",
      "Italian property taxes, year by year",
      "The official OMI price ranges for its zone",
    ],
    image: "card-real-estate",
    height: 1010,
    glow: "#B4532A",
  },
];

/** The top of a phone running the app, on the ink and the glow of its own banners, in [glow]'s colour.
    The screen's ground is the pictures' own (#F6F5EE), so where a picture ends never shows;
    a metal rim keeps the dark frame apart from the dark ground. */
function Stage({ image, height, alt, glow, className = "", width = "max-w-[360px]" }: {
  image: string;
  height: number;
  alt: string;
  glow: string;
  className?: string;
  /** How wide the piece is drawn at most. */
  width?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[24px] bg-ink px-6 pt-10 sm:pt-12 ${className}`}
      style={{ backgroundImage: `radial-gradient(ellipse 80% 90% at 100% 0%, ${glow}99, transparent)` }}
    >
      <div className={`mx-auto h-full ${width} rounded-t-[40px] bg-[#0d0c0b] px-2.5 pt-2.5 shadow-[0_0_60px_-10px_rgba(0,0,0,0.6)] ring-2 ring-[#857d74]`}>
        <div className="h-full overflow-hidden rounded-t-[30px] bg-[#F6F5EE] pt-2.5">
          <Image src={`/images/${image}.webp`} alt={alt} width={780} height={height} className="h-auto w-full" />
        </div>
      </div>
    </div>
  );
}

export function Worlds() {
  return (
    <section id="features" className={BAND}>
      <Eyebrow>What it does</Eyebrow>
      <Heading>Three worlds you own.<br />One picture of them.</Heading>
      <Lede>Each is a complete tool on its own. Together they add up to one net worth.</Lede>

      <div className="mt-16 space-y-16 md:mt-20 md:space-y-24">
        {WORLDS.map((w, i) => (
          <article key={w.title} className="grid items-center gap-9 lg:grid-cols-2 lg:gap-20">
            <div className={i % 2 ? "lg:order-2" : ""}>
              <h3 className="font-display text-[30px] font-bold leading-tight tracking-[-0.02em]">{w.title}</h3>
              <p className="mt-3 max-w-md text-[17px] leading-relaxed text-ink-soft">{w.text}</p>
              <Arrows items={w.points} className="mt-7 border-t border-line pt-7" />
            </div>
            <Stage image={w.image} height={w.height} alt={`${w.title} in the app`} glow={w.glow} className="h-[340px] sm:h-[440px]" />
          </article>
        ))}
      </div>

      {/* The picture's own ground, and the picture run off the bottom: no edge of it shows. */}
      <article className="mt-16 grid items-center gap-8 overflow-hidden rounded-[24px] border border-line bg-[#F6F5EE] px-7 pt-7 md:mt-24 md:px-10 md:pt-10 lg:grid-cols-[4fr_7fr] lg:gap-14">
        <div className="lg:pb-10">
          <p className="text-[15px] font-semibold text-gold-dark">Added up</p>
          <h3 className="mt-2 font-display text-[30px] font-bold leading-tight tracking-[-0.02em]">One net worth</h3>
          <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">
            Portfolios, cash and property, less what you owe, in your currency: today, and month by
            month since you started.
          </p>
        </div>
        <Image src="/images/card-net-worth.webp" alt="The net worth in the app, split between portfolios, cash and real estate" width={1500} height={658} className="aspect-[1500/638] w-full self-end object-cover object-top" />
      </article>
    </section>
  );
}

// ─── ADVISORS ──────────────────────────────────────────────────────────────────

const STEPS = [
  { title: "Write your policy", text: "Your goals, your horizon and the risk you accept, set down as an Investment Policy." },
  { title: "Find a match", text: "Advisors are suggested by how closely they fit it. You ask one, with a first message." },
  { title: "Share what you choose", text: "Pick the portfolios they may see, and your property if you wish. They get a sealed copy that only they can open." },
  { title: "Stay in charge", text: "They read, and never change a thing. Stop sharing, and their copy is deleted." },
];

/** What an advisor does first: be found, answer, follow. */
const PRACTICE = [
  {
    title: "Say what you offer",
    text: "A profile in the words of the investors' policies: what you manage, the purposes and risk profiles you follow, how you meet and how you are paid. Publish it, update it, take it down.",
    image: "card-advisor-profile",
    alt: "An advisor's profile in the app: what they offer and what they manage",
    glow: "#C49A3C",
  },
  {
    title: "Answer who writes to you",
    text: "An investor who chose you sends a request. Read their Investment Policy first, then accept them as a client, or decline.",
    image: "card-advisor-requests",
    alt: "An investor's request in the app, with their Investment Policy to read and the choice to accept or decline",
    glow: "#6E8B88",
  },
  {
    title: "See your whole practice",
    text: "The assets under advice and each client's share of them, what they put in and what it made, and every client's return and risk side by side.",
    image: "card-advisor-clients",
    alt: "An advisor's clients in the app: the assets under advice and each client's share",
    glow: "#2F6FDB",
  },
];

/** The rest of an advisor's desk. */
const DESK = [
  { title: "Messages", text: "A conversation with each client, where everything else starts." },
  { title: "Appointments", text: "Propose a time, the client accepts or declines, and it shows in your calendar." },
  { title: "Fees", text: "Propose your terms to a client, and send the payment requests that follow." },
  { title: "Earnings", text: "What your clients paid you, by month, by source and by client." },
];

export function Advisors() {
  return (
    <section id="advisors" className="border-y border-line bg-paper">
      <div className={BAND}>
        <div className="grid gap-12 lg:grid-cols-[6fr_5fr] lg:gap-20">
          <div>
            <Eyebrow>Advisors</Eyebrow>
            <Heading>A second pair of eyes, when you want one.</Heading>
            <Lede>
              Videres works without anyone else. If you would like a professional&apos;s view, you
              find one inside the app, and decide exactly what they see.
            </Lede>
            <ol className="mt-10 border-l border-line">
              {STEPS.map((s) => (
                <li key={s.title} className="relative pb-8 pl-7 last:pb-0">
                  <span className="absolute -left-[5px] top-[9px] h-[9px] w-[9px] rounded-full bg-gold" aria-hidden />
                  <h3 className="text-[18px] font-semibold">{s.title}</h3>
                  <p className="mt-1.5 max-w-lg text-[16px] leading-relaxed text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 max-w-lg text-[14px] leading-relaxed text-faint">
              An advisor shows their number on Italy&apos;s OCF register, for you to check on the register itself.
            </p>
          </div>
          <Stage image="card-policy" height={1010} alt="An Investment Policy in the app: its purpose, goals and target return" glow="#C49A3C" className="h-[380px] lg:h-[580px] lg:self-center" width="max-w-[410px]" />
        </div>

        <div className="mt-16 border-t border-line pt-14 md:mt-24 md:pt-20">
          <Eyebrow>If you are an advisor</Eyebrow>
          <h3 className="font-display text-[clamp(26px,3vw,36px)] font-bold leading-tight tracking-[-0.02em]">Your practice, in the same app.</h3>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-soft">
            Open Videres as an advisor and it is your desk: the investors who look for you, the
            clients you follow, and what you agreed with each of them.
          </p>

          <ul className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-8">
            {PRACTICE.map((p) => (
              <li key={p.title} className="grid items-center gap-6 sm:grid-cols-2 lg:block">
                <Stage image={p.image} height={1010} alt={p.alt} glow={p.glow} className="h-[340px] lg:h-[400px]" />
                <div className="lg:mt-6">
                  <h4 className="text-[19px] font-semibold">{p.title}</h4>
                  <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <article className="mt-12 grid overflow-hidden rounded-[24px] bg-ink text-cream md:mt-16 lg:grid-cols-[4fr_7fr]">
            <div className="p-7 md:p-10 lg:self-center">
              <p className="text-[15px] font-semibold text-gold-soft">Client by client</p>
              <h4 className="mt-2 font-display text-[30px] font-bold leading-tight tracking-[-0.02em]">Each portfolio, as they share it.</h4>
              <p className="mt-3 text-[17px] leading-relaxed text-cream/75">
                Open a client and read what they chose to show you: performance, transactions,
                trading costs and the key figures. Yours is a read-only copy, renewed after they
                change something.
              </p>
              <Arrows
                light
                className="mt-6"
                items={[
                  "Set a watch rule on a client's portfolio, to be told when it moves",
                  "Share a strategy: they read its targets, and where the portfolio stands",
                ]}
              />
            </div>
            <div className="px-7 pb-7 md:px-10 md:pb-10 lg:self-center lg:py-10 lg:pl-0">
              <div className="rounded-[14px] bg-[#0d0c0b] p-1.5 ring-2 ring-[#857d74] sm:rounded-[20px] sm:p-2.5">
                <Image
                  src="/images/card-advisor-client.webp"
                  alt="A client's page as their advisor sees it: value, invested, profit and return, the note that it is a read-only copy, their performance since inception and the month so far"
                  width={1500}
                  height={1241}
                  className="aspect-[1500/1228] w-full rounded-[8px] sm:rounded-[10px] object-cover object-top"
                />
              </div>
            </div>
          </article>

          <dl className="mt-12 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {DESK.map((d) => (
              <div key={d.title} className="border-t border-line pt-5">
                <dt className="text-[17px] font-semibold">{d.title}</dt>
                <dd className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{d.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

// ─── PRINCIPLES ────────────────────────────────────────────────────────────────

const PRINCIPLES = [
  { title: "Your data stays on your device", text: "Each profile is a database there, and every figure is worked out there. No account, no server of ours, no advertising." },
  { title: "Numbers from your data only", text: "A figure the assistant quotes was read from your records by the app. The model never works one out itself." },
  { title: "Analysis, never advice", text: "Videres tells you what is happening. What to do about it is yours, or your advisor's." },
  { title: "Nothing changes on its own", text: "The assistant proposes, and a change runs only once you confirm it. A transfer is suggested, never linked for you." },
  { title: "A source on every figure", text: "Prices, rates and property values come from public sources, read by your own device and named where they are shown." },
  { title: "Open to read and change", text: "Under the GNU AGPL v3: read how a figure is computed, change it, and send the change back." },
];

export function Principles() {
  return (
    <section id="principles" className={`${BAND} grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-20`}>
      <div>
        <Eyebrow>Principles</Eyebrow>
        <Heading>Six rules we don&apos;t bend.</Heading>
        <Lede>Money software earns trust slowly. These are written into the code, and the code is there to check.</Lede>
        <WindowScene className="mt-10 hidden w-full max-w-[300px] lg:block" />
      </div>
      <div className="grid content-start gap-x-12 sm:grid-cols-2">
        {PRINCIPLES.map((p) => (
          <div key={p.title} className="border-t border-line py-7">
            <h3 className="font-display text-[21px] font-bold leading-snug tracking-[-0.01em]">{p.title}</h3>
            <p className="mt-2.5 text-[16px] leading-relaxed text-ink-soft">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── ASSISTANT ─────────────────────────────────────────────────────────────────

const QUESTIONS = [
  "Where did my money go in the last six months?",
  "Explain my drawdown last spring",
  "What do I pay in tax on the flat in Turin?",
  "How far is my portfolio from my policy?",
];

const ASSISTANT = [
  { title: "Your model, your key", text: "Anthropic, Gemini, an OpenAI-compatible provider, or Ollama on your own computer." },
  { title: "It asks before it acts", text: "It can propose a transaction, a category or a backtest. Nothing runs until you confirm." },
  { title: "Off until you turn it on", text: "Without a provider and your consent, nothing is sent anywhere." },
];

export function Assistant() {
  return (
    <section id="assistant" className="bg-ink text-cream">
      <div className={`${BAND} grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
        <div className="lg:order-2">
          <Eyebrow light>Assistant</Eyebrow>
          <Heading>Questions in plain words. Answers in your own numbers.</Heading>
          <Lede light>It reads your figures as the app computes them, and answers with charts and tables drawn from them.</Lede>
          <p className="mb-3 mt-9 text-[14px] text-cream/55">Ask it, for example</p>
          <ul className="flex flex-wrap gap-2">
            {QUESTIONS.map((q) => (
              <li key={q} className="rounded-full border border-white/15 px-4 py-2 text-[15px] text-cream/85">{q}</li>
            ))}
          </ul>
          <dl className="mt-10">
            {ASSISTANT.map((a) => (
              <div key={a.title} className="grid gap-1 border-t border-white/10 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                <dt className="text-[16px] font-semibold">{a.title}</dt>
                <dd className="text-[16px] leading-relaxed text-cream/70">{a.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-[22px] bg-white p-3 shadow-[0_0_80px_-20px_rgba(196,154,60,0.45)]">
          <Image
            src="/images/card-assistant.webp"
            alt="The assistant answers where the money went in the last six months, with a chart of spending by category"
            width={1200}
            height={1044}
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}

// ─── BEFORE IT HAPPENS ─────────────────────────────────────────────────────────

const TOOLS = [
  { figure: "40", unit: "years of prices, at most", title: "Strategies", text: "Pick a ready-made mix or set your own weights and rebalancing rule, run it on the past, and compare several side by side before you adopt one." },
  { figure: "3", unit: "real crises", title: "Stress tests", text: "Put a portfolio through the 2008 crisis, the Covid crash or the 2022 rate hikes, or a shock of your own." },
  { figure: "10,000", unit: "simulated markets", title: "Projections", text: "Will it reach a goal, will it last, and how much could you take out each month." },
  { figure: "1", unit: "page", title: "Taxes", text: "What Italy asks in a year on investments, property and holdings, with the instalments. An estimate to plan with." },
];

/** A phone's screen in its frame, rounded in proportion to its width. */
function Phone({ image, alt, className = "" }: { image: string; alt: string; className?: string }) {
  return (
    <div className={`rounded-[13%/6.2%] bg-[#0d0c0b] p-[3.2%] shadow-[0_40px_80px_-30px_rgba(28,25,23,0.6)] ${className}`}>
      <Image src={`/images/${image}.webp`} alt={alt} width={600} height={1298} className="h-auto w-full rounded-[10.5%/4.85%]" />
    </div>
  );
}

export function Foresight() {
  return (
    <section className={`${BAND} grid items-center gap-14 lg:grid-cols-[7fr_5fr] lg:gap-20`}>
      <div>
        <Eyebrow>Tools</Eyebrow>
        <Heading>Try it before it happens.</Heading>
        <Lede>A strategy, a crisis, a goal or a tax year, run before any of it is real.</Lede>
        <dl className="mt-12 border-b border-line">
          {TOOLS.map((t) => (
            <div key={t.title} className="grid grid-cols-[6.5rem_1fr] gap-x-5 border-t border-line py-6 sm:grid-cols-[11rem_1fr] sm:gap-x-8">
              <dt>
                <span className="block font-display text-[clamp(30px,4vw,44px)] font-bold leading-none tracking-[-0.03em]">{t.figure}</span>
                <span className="mt-1.5 block text-[14px] leading-snug text-faint">{t.unit}</span>
              </dt>
              <dd>
                <h3 className="text-[18px] font-semibold">{t.title}</h3>
                <p className="mt-1.5 text-[16px] leading-relaxed text-ink-soft">{t.text}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="relative mx-auto w-full max-w-[470px] pb-[16%]">
        <Phone image="phone-strategy" alt="A new strategy in the app on a phone: ready-made mixes to pick from, the balanced 60/40 chosen, and the button that runs its backtest" className="w-[48%]" />
        <Phone image="phone-compare" alt="Three strategies compared in the app on a phone: their cumulative return on one chart, then what each is worth and what went into it" className="absolute right-0 top-[10%] w-[48%]" />
      </div>
    </section>
  );
}

// ─── GET IT ────────────────────────────────────────────────────────────────────

const FACTS = [
  ["Runs on", "macOS, Windows and Android"],
  ["Price", "Free"],
  ["Account", "None to open"],
  ["Sync", "Optional, end-to-end encrypted, through your own WebDAV or S3 storage"],
  ["Licence", "GNU AGPL v3"],
];

export function Get() {
  return (
    <section id="get" className="bg-sand">
      <div className={`${BAND} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
        <div>
          <Eyebrow>{APP_DOWNLOAD_URL ? "Get it" : "Coming soon"}</Eyebrow>
          <Heading>On your devices, and nowhere else.</Heading>
          <Lede>
            {APP_DOWNLOAD_URL
              ? "Open the app and start. There is no server to set up and nothing to sign up to."
              : "The first public release is being prepared. There will be no server to set up and nothing to sign up to."}
          </Lede>
          <div className="mt-8">
            {APP_DOWNLOAD_URL ? (
              <Button href={APP_DOWNLOAD_URL}>Download Videres <ArrowRight className="h-4 w-4" aria-hidden /></Button>
            ) : (
              <Button href={GITHUB_ORG_URL}><GitHubIcon /> Follow it on GitHub</Button>
            )}
          </div>
        </div>
        <dl className="self-center border-b border-ink/15">
          {FACTS.map(([name, value]) => (
            <div key={name} className="grid grid-cols-[6.5rem_1fr] gap-x-6 border-t border-ink/15 py-4 text-[16px]">
              <dt className="text-ink-soft">{name}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// ─── ROADMAP ───────────────────────────────────────────────────────────────────

export function Roadmap() {
  return (
    <section id="roadmap" className={BAND}>
      <Eyebrow>Roadmap</Eyebrow>
      <Heading>Where it is, where it&apos;s going.</Heading>
      <Lede>A direction, not a schedule.</Lede>
      <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
        {ROADMAP.map((s) => (
          <div key={s.label} className={`border-t-2 pt-6 ${s.current ? "border-gold" : "border-line"}`}>
            <span className={`inline-block rounded-[3px] px-2.5 py-1 text-[13px] font-semibold ${s.current ? "bg-gold text-ink" : "border border-line text-ink-soft"}`}>{s.label}</span>
            <h3 className="mt-5 font-display text-[23px] font-bold leading-tight tracking-[-0.01em] text-balance">{s.title}</h3>
            <Arrows items={s.items} className="mt-5" />
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── WHAT'S NEW ────────────────────────────────────────────────────────────────

export function WhatsNew({ entries }: { entries: ChangelogEntry[] }) {
  if (entries.length === 0) return null;
  return (
    <section className="border-t border-line">
      <div className={`${BAND} grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-20`}>
        <div>
          <Eyebrow>Changelog</Eyebrow>
          <Heading>What&apos;s new.</Heading>
          <div className="mt-6"><ArrowLink href="/changelog">The full changelog</ArrowLink></div>
        </div>
        <ul className="border-b border-line">
          {entries.map((e) => (
            <li key={e.slug} className="border-t border-line">
              <Link href={`/changelog#${e.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[11rem_1fr_auto] sm:items-center">
                <time dateTime={e.date} className="text-[15px] text-faint">{formatDate(e.date)}</time>
                <span className="text-[19px] font-semibold transition-colors group-hover:text-gold-dark">{e.title}</span>
                <ArrowRight className="hidden h-5 w-5 text-faint transition-transform group-hover:translate-x-1 sm:block" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
