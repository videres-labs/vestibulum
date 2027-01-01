"use client";

import { BookOpen, Building2, ChartCandlestick, ChartPie, Newspaper, TrendingUp, Wallet } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { WRAP } from "../ui";

const TABS = [
  { id: "net-worth", label: "Net worth", icon: ChartPie, text: "Everything you own and owe, added up in your currency and revalued every day." },
  { id: "investments", label: "Investments", icon: TrendingUp, text: "Holdings from every broker, with performance net of costs, risk and allocation." },
  { id: "assets", label: "Single assets", icon: ChartCandlestick, text: "A page for each holding: its price over time, your position and what it has earned you." },
  { id: "spending", label: "Spending", icon: Wallet, text: "Accounts and cards by category, with budgets and the payments still to come." },
  { id: "real-estate", label: "Real estate", icon: Building2, text: "Each property's equity, yield and cash flow, with its mortgage, rent and taxes." },
  { id: "journal", label: "Journal", icon: BookOpen, text: "Articles by investors and advisors, to read, save and discuss, and a place to write your own." },
  { id: "news", label: "News", icon: Newspaper, text: "The day's headlines and the months before, by topic or narrowed to the assets you hold." },
];

/** The app on a desktop and a phone, one tab for each of its worlds, a single asset, the Journal and the news. */
export function Showcase() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const to = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: TABS.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = (to + TABS.length) % TABS.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="relative mt-12 md:mt-16">
      {/* The ground turns from ink to paper behind the picture, a gold glow where they meet. */}
      <div className="absolute inset-x-0 top-0 h-[58%] bg-[radial-gradient(ellipse_60%_90%_at_70%_100%,rgba(196,154,60,0.32),transparent)]" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 top-[58%] bg-cream" aria-hidden />

      <div className={`${WRAP} relative`}>
        <div role="tablist" aria-label="The app" onKeyDown={onKeyDown} className="flex gap-5 overflow-x-auto border-b border-white/15 sm:gap-9">
          {TABS.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={i === active}
              aria-controls={`panel-${t.id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`inline-flex h-12 shrink-0 items-center gap-2 border-b-2 text-[14px] font-semibold transition-colors sm:text-[15px] ${
                i === active ? "border-gold text-cream" : "border-transparent text-cream/55 hover:text-cream"
              }`}
            >
              <t.icon className="hidden h-4 w-4 sm:block" aria-hidden /> {t.label}
            </button>
          ))}
        </div>

        {/* The panels share one cell, so changing tab never moves the page. */}
        <div className="mt-8 grid">
          {TABS.map((t, i) => (
            <div
              key={t.id}
              role="tabpanel"
              id={`panel-${t.id}`}
              aria-labelledby={`tab-${t.id}`}
              className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-300 ${i === active ? "opacity-100" : "invisible opacity-0"}`}
            >
              <div className="relative pb-[7%] pr-[6%]">
                <Image
                  src={`/images/desktop-${t.id}.webp`}
                  alt={`${t.label} in Videres on a desktop`}
                  width={2080}
                  height={1300}
                  loading="eager"
                  fetchPriority={i === 0 ? "high" : "low"}
                  className="h-auto w-full rounded-[clamp(6px,1vw,14px)] shadow-[0_40px_80px_-32px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
                />
                <div className="absolute bottom-0 right-0 w-[25%] rounded-[clamp(14px,3.6vw,40px)] bg-[#0d0c0b] p-[clamp(3px,0.75vw,8px)] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-[#857d74] sm:ring-2">
                  <Image
                    src={`/images/phone-${t.id}.webp`}
                    alt={`${t.label} in Videres on a phone`}
                    width={600}
                    height={1298}
                    loading="eager"
                    fetchPriority="low"
                    className="h-auto w-full rounded-[clamp(11px,3vw,33px)]"
                  />
                  <span className="absolute left-1/2 top-[3%] h-[2.6%] w-[28%] -translate-x-1/2 rounded-full bg-[#0d0c0b]" />
                </div>
              </div>
              <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-ink-soft">{t.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[13px] text-faint">The people, companies, articles and figures in the pictures are invented.</p>
      </div>
    </div>
  );
}
