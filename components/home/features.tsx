import { Code, KeyRound, Landmark, MessageCircle, Server, ShieldCheck, SlidersHorizontal, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { INSTALL_URL } from "@/lib/site";
import { ArrowLink, Lead, SectionHead, Title } from "../ui";
import { WindowScene } from "./WindowScene";

export const SECTION = "mx-auto max-w-[1200px] px-3 py-16 md:px-6 md:py-24";

// ─── EVERYTHING IN ONE PLACE ───────────────────────────────────────────────────

const WORLDS = [
  { title: "Investments", text: "Import your broker's file and see returns, risk and what every trade cost you.", image: "card-investments", w: 780, h: 964, wide: false },
  { title: "Net worth", text: "Portfolios, cash and property, less what you owe, in one total.", image: "card-net-worth", w: 1500, h: 658, wide: true },
  { title: "Real estate", text: "A ledger for every property: mortgage, rent, taxes, and what it really yields.", image: "card-real-estate", w: 1500, h: 633, wide: true },
  { title: "Spending", text: "Categories that learn from your corrections, and budgets that keep pace.", image: "card-spending", w: 780, h: 1071, wide: false },
];

export function Everything() {
  return (
    <section id="features" className={SECTION}>
      <SectionHead title="Everything in" em="one place.">
        Each part is a complete tool on its own. Together they add up to one picture of what you have.
      </SectionHead>
      <div className="mt-14 grid gap-5 lg:grid-cols-12">
        {WORLDS.map((w) => (
          <article key={w.title} className={`flex flex-col overflow-hidden rounded-[32px] bg-sand lg:h-[440px] ${w.wide ? "lg:col-span-7" : "lg:col-span-5"}`}>
            <Lead title={w.title} className="max-w-[30rem] p-7 text-[20px] md:px-9 md:pt-9">{w.text}</Lead>
            <div className="mx-5 mt-auto max-h-[290px] shrink-0 overflow-hidden rounded-t-[22px] bg-cream px-2 pt-2 shadow-[0_-2px_40px_-12px_rgba(28,25,23,0.22)] md:mx-9">
              <Image src={`/images/${w.image}.webp`} alt={`${w.title} in the app`} width={w.w} height={w.h} className="h-auto w-full" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// ─── POINTS ────────────────────────────────────────────────────────────────────

type Point = { icon: LucideIcon; title: string; text: string };

function Points({ points }: { points: Point[] }) {
  return (
    <ul className="mt-9 space-y-6">
      {points.map((p) => (
        <li key={p.title} className="flex gap-4">
          <p.icon className="mt-1 h-5 w-5 shrink-0 text-gold-dark" strokeWidth={1.6} aria-hidden />
          <Lead title={p.title} className="text-[17px] leading-relaxed">{p.text}</Lead>
        </li>
      ))}
    </ul>
  );
}

// ─── PRIVACY ───────────────────────────────────────────────────────────────────

const PRIVACY: Point[] = [
  { icon: Server, title: "On your machine", text: "Your records stay in a database you run. No account with us, no advertising, nothing sold." },
  { icon: Landmark, title: "Read-only banking", text: "Open banking with a consent you renew. Your bank is only ever read: no payment starts here." },
  { icon: Code, title: "Open source", text: "Every line is under the GNU AGPL v3. Read how a figure is computed, and change it." },
];

export function Privacy() {
  return (
    <section id="privacy" className="mx-auto max-w-[1200px] px-3 md:px-6">
      <div className="grid items-center gap-10 overflow-hidden rounded-[32px] bg-gradient-to-b from-[#E9D9B4] to-paper ring-1 ring-line lg:grid-cols-2">
        <div className="px-7 pt-10 md:px-16 lg:py-16 lg:pr-0">
          <Title title="Your finances" em="stay yours." />
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-ink-soft">
            A window on what you own, and you are the only one standing at it.
          </p>
          <Points points={PRIVACY} />
        </div>
        <WindowScene className="mx-auto w-full max-w-[520px] self-end px-4 lg:px-8" />
      </div>
    </section>
  );
}

// ─── ASSISTANT ─────────────────────────────────────────────────────────────────

const ASSISTANT: Point[] = [
  { icon: MessageCircle, title: "Plain questions", text: "Ask about spending, performance or taxes, and get charts and tables back." },
  { icon: ShieldCheck, title: "Your real figures", text: "Every number comes from a tool that read your data. The model never works one out itself." },
  { icon: KeyRound, title: "Your choice of model", text: "Run one locally with Ollama, use your own key with a provider, or leave the assistant off." },
  { icon: SlidersHorizontal, title: "Analysis, never advice", text: "It tells you what is happening. What to do about it is yours, or your advisor's." },
];

export function Assistant() {
  return (
    <section id="assistant" className="mx-auto max-w-[1200px] px-3 pt-16 md:px-6 md:pt-20">
      <div className="grid gap-10 overflow-hidden rounded-[32px] bg-sand lg:grid-cols-2 lg:items-center">
        <div className="px-7 pt-10 md:px-16 lg:py-16 lg:pr-0">
          <Title title="Answers from" em="your own numbers." />
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-ink-soft">
            An AI assistant that knows your accounts, your portfolios and your home.
          </p>
          <Points points={ASSISTANT} />
          <div className="mt-6"><ArrowLink href={INSTALL_URL}>Set up a model</ArrowLink></div>
        </div>
        <div className="mx-5 mb-8 overflow-hidden rounded-[22px] bg-white p-3 shadow-[0_24px_60px_-24px_rgba(28,25,23,0.35)] md:mx-16 lg:mb-0 lg:ml-0">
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

