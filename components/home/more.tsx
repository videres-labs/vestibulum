import { ArrowRight, Check, Laptop, Plus, Server } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ROADMAP } from "@/content/roadmap";
import { formatDate, type ChangelogEntry } from "@/lib/changelog";
import { APP_DOWNLOAD_URL, CONTRIBUTE_URL, DISCORD_URL, GITHUB_ORG_URL, INSTALL_URL } from "@/lib/site";
import { ArrowLink, Button, DiscordIcon, GitHubIcon, Lead, SectionHead, SmartLink } from "../ui";
import { SECTION } from "./features";

// ─── YOU, AND YOUR ADVISOR ─────────────────────────────────────────────────────

const SIDES = [
  {
    kicker: "On your own",
    title: "You",
    text: "Free, complete, and yours to run. Bring your data in and see where you stand.",
    points: ["Portfolios, accounts and property", "Every Italian tax of the year, estimated", "Strategies, stress tests and projections"],
  },
  {
    kicker: "If you want one",
    title: "Your advisor",
    text: "Find a professional, share only what you choose, and work on it together.",
    points: ["Checked against Italy's OCF register", "An investment policy you write down", "They read, you decide"],
  },
];

export function Together() {
  return (
    <section className={SECTION}>
      <SectionHead title="Yours alone." em="Shared when you say so." stacked>
        Everything works without anyone else. An advisor joins only if you invite them.
      </SectionHead>
      <div className="relative mx-auto mt-14 grid max-w-[1024px] gap-5 md:grid-cols-2">
        {SIDES.map((s) => (
          <article key={s.title} className="rounded-[32px] bg-sand p-8 md:p-10">
            <p className="text-[15px] text-faint">{s.kicker}</p>
            <h3 className="mt-1 font-display text-[30px] font-bold tracking-[-0.02em]">{s.title}</h3>
            <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">{s.text}</p>
            <ul className="mt-6 space-y-3">
              {s.points.map((p) => (
                <li key={p} className="flex gap-3 text-[16px]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-gold-dark" aria-hidden /> {p}
                </li>
              ))}
            </ul>
          </article>
        ))}
        <span className="absolute left-1/2 top-1/2 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream text-faint ring-1 ring-line md:grid" aria-hidden>
          <Plus className="h-5 w-5" />
        </span>
      </div>
    </section>
  );
}

// ─── FIGURES ───────────────────────────────────────────────────────────────────

const FIGURES = [
  { value: "40 yrs", label: "of prices", note: "behind a strategy's backtest" },
  { value: "10,000", label: "scenarios", note: "in every projection" },
  { value: "3", label: "real crises", note: "in every stress test" },
  { value: "0", label: "accounts with us", note: "needed to use it" },
];

export function Foresight() {
  return (
    <section className={SECTION}>
      <SectionHead title="A professional's tools," em="on your own numbers." stacked />
      <dl className="mx-auto mt-12 grid max-w-[1024px] grid-cols-2 gap-y-10 text-center md:grid-cols-4">
        {FIGURES.map((f) => (
          <div key={f.label} className="flex flex-col">
            <dt className="order-2 mt-2">
              <span className="block text-[16px] font-semibold">{f.label}</span>
              <span className="text-[14px] text-faint">{f.note}</span>
            </dt>
            <dd className="font-display text-[clamp(38px,4.6vw,54px)] font-bold leading-none tracking-[-0.03em]">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// ─── HOW TO RUN IT ─────────────────────────────────────────────────────────────

function Chips({ title, items }: { title: string; items: string[] }) {
  return (
    <>
      <p className="mt-6 text-[15px] text-ink-soft">{title}</p>
      <ul className="mb-8 mt-3 flex flex-wrap gap-2">
        {items.map((i) => <li key={i} className="rounded-full bg-cream px-3.5 py-1.5 text-[14px] font-medium">{i}</li>)}
      </ul>
    </>
  );
}

export function Run() {
  return (
    <section id="run" className={SECTION}>
      <SectionHead title="Choose how you" em="run Videres.">
        On a server of your own, or as an app that keeps everything on the device.
      </SectionHead>
      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        <article className="flex flex-col rounded-[32px] bg-sand p-6 md:p-9">
          <div className="h-[230px] overflow-hidden rounded-[18px] bg-night text-left shadow-[0_24px_50px_-24px_rgba(28,25,23,0.7)]">
            <div className="flex gap-2 border-b border-white/10 px-5 py-4" aria-hidden>
              {["#B4532A", "#C49A3C", "#6E8B88"].map((c) => <span key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}
            </div>
            <pre className="overflow-x-auto px-5 py-4 font-mono text-[13px] leading-[1.9] text-[#E7E1D3]" tabIndex={0} aria-label="The commands that install Videres">
              <code>
                {["cd videres", "bin/init", "docker compose up -d", "bin/add-user you@example.com"].map((c) => (
                  <span key={c} className="block"><span className="select-none text-gold">$ </span>{c}</span>
                ))}
                <span className="mt-2 block text-[#9DB5B1]">✓ On http://localhost</span>
              </code>
            </pre>
          </div>
          <Way icon={Server} title="Self-hosted" />
          <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">
            Download one folder and start it with Docker. The platform, its database and its sign-in
            come up on one machine, and you open it in your browser.
          </p>
          <Chips title="What it needs" items={["Docker Compose 2.24+", "3 GB of memory", "8 GB of disk"]} />
          <Button href={INSTALL_URL} className="mt-auto w-full">Installation guide <ArrowRight className="h-4 w-4" aria-hidden /></Button>
        </article>

        <article className="flex flex-col rounded-[32px] bg-sand p-6 md:p-9">
          <div className="h-[230px] overflow-hidden [mask-image:linear-gradient(#000_70%,transparent)]">
            <div className="mx-auto w-[270px] rounded-t-[38px] bg-[#0d0c0b] p-2 pb-0">
              <Image src="/images/phone-net-worth.webp" alt="The net worth in the app on a phone" width={600} height={1298} className="h-auto w-full rounded-t-[31px]" />
            </div>
          </div>
          <Way icon={Laptop} title="Desktop & mobile" soon={!APP_DOWNLOAD_URL} />
          <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">
            The standalone app, with no server at all: your data stays on the device, and syncs
            between yours end-to-end encrypted, through storage you choose.
          </p>
          <Chips title={APP_DOWNLOAD_URL ? "Available for" : "Being prepared for"} items={["macOS", "Windows", "Android"]} />
          {APP_DOWNLOAD_URL ? (
            <Button href={APP_DOWNLOAD_URL} tone="light" className="mt-auto w-full">Download the app <ArrowRight className="h-4 w-4" aria-hidden /></Button>
          ) : (
            <Button href={GITHUB_ORG_URL} tone="light" className="mt-auto w-full"><GitHubIcon /> Follow it on GitHub</Button>
          )}
        </article>
      </div>
    </section>
  );
}

function Way({ icon: Icon, title, soon = false }: { icon: typeof Server; title: string; soon?: boolean }) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-x-3.5 gap-y-2">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-cream"><Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden /></span>
      <h3 className="font-display text-[26px] font-bold tracking-[-0.02em]">{title}</h3>
      {soon && <span className="rounded-full bg-gold-soft px-3 py-1 text-[13px] font-semibold">Coming soon</span>}
    </div>
  );
}

// ─── FURTHER TOOLS ─────────────────────────────────────────────────────────────

const TOOLS = [
  { title: "Stress tests", text: "Put your portfolio through a past crash, or a shock you pick.", image: "card-stress-test", h: 1246 },
  { title: "Projections", text: "See if you would reach a goal, or how long withdrawals would last.", image: "card-projection", h: 1246 },
  { title: "Taxes", text: "What Italy asks on investments and property, year by year.", image: "card-taxes", h: 999 },
];

export function Tools() {
  return (
    <section className={SECTION}>
      <SectionHead title="Look" em="further ahead.">
        Try a crisis, a goal or a tax year on your own figures before it happens.
      </SectionHead>
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {TOOLS.map((t) => (
          <article key={t.title} className="flex h-[440px] flex-col overflow-hidden rounded-[32px] bg-sand">
            <Lead title={t.title} className="p-7 text-[18px] lg:p-8 lg:pb-6">{t.text}</Lead>
            <div className="mx-5 mt-auto h-[285px] shrink-0 overflow-hidden rounded-t-[22px] bg-cream px-1.5 pt-1.5 shadow-[0_-2px_40px_-12px_rgba(28,25,23,0.22)] lg:mx-8">
              <Image src={`/images/${t.image}.webp`} alt={`${t.title} in the app`} width={720} height={t.h} className="h-auto w-full" />
            </div>
          </article>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-x-10">
        <ArrowLink href={GITHUB_ORG_URL}>View on GitHub</ArrowLink>
        <ArrowLink href={CONTRIBUTE_URL}>Contribute</ArrowLink>
      </div>
    </section>
  );
}

// ─── ROADMAP ───────────────────────────────────────────────────────────────────

export function Roadmap() {
  return (
    <section id="roadmap" className="mx-auto max-w-[1200px] px-3 md:px-6">
      <div className="rounded-[32px] bg-night px-7 py-14 text-cream md:px-12 md:py-20">
        <SectionHead title="Where it is," em="where it's going." />
        <p className="mt-5 text-center text-[17px] text-cream/70">A direction, not a schedule.</p>
        <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
          {ROADMAP.map((s) => (
            <div key={s.label}>
              <span className={`inline-block rounded-full px-3.5 py-1 text-[14px] font-semibold ${s.current ? "bg-gold text-ink" : "text-cream/80 ring-1 ring-white/25"}`}>{s.label}</span>
              <h3 className="mt-5 font-display text-[22px] font-bold leading-tight tracking-[-0.01em] text-balance">{s.title}</h3>
              <ul className="mt-5 space-y-3 text-[15px] leading-snug text-cream/75">
                {s.items.map((i) => <li key={i} className="border-t border-white/10 pt-3">{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── WHAT'S NEW ────────────────────────────────────────────────────────────────

export function WhatsNew({ entries }: { entries: ChangelogEntry[] }) {
  if (entries.length === 0) return null;
  return (
    <section className={SECTION}>
      <SectionHead title="Built in the open," em="week by week." />
      <ul className="mx-auto mt-12 max-w-3xl border-b border-line">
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
      <div className="mt-6 text-center"><ArrowLink href="/changelog">The full changelog</ArrowLink></div>
    </section>
  );
}

// ─── CLOSING ───────────────────────────────────────────────────────────────────

export function Closing() {
  return (
    <section className="px-5 pb-28 pt-10 text-center md:pb-36">
      <h2 className="font-display text-[clamp(38px,5.4vw,60px)] font-bold leading-[1.04] tracking-[-0.03em]">
        See your things, <br /><em>all of them.</em>
      </h2>
      <p className="mx-auto mt-6 max-w-md text-[18px] leading-relaxed text-ink-soft">
        That is what <i>vide res</i> means. Install Videres and start with one account.
      </p>
      <Button href="/#run" className="mt-8">Get Videres free</Button>
      {DISCORD_URL && (
        <p className="mt-4">
          <SmartLink href={DISCORD_URL} className="inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-ink-soft hover:text-ink"><DiscordIcon /> Join the Discord</SmartLink>
        </p>
      )}
    </section>
  );
}
