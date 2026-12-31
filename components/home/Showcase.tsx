"use client";

import { Building2, ChartPie, TrendingUp, Wallet } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

const TABS = [
  { id: "net-worth", label: "Net worth", icon: ChartPie, text: "Everything you own and owe, added up in your currency and revalued every day." },
  { id: "investments", label: "Investments", icon: TrendingUp, text: "Holdings from every broker, with performance net of costs, risk and allocation." },
  { id: "spending", label: "Spending", icon: Wallet, text: "Accounts and cards by category, with budgets and the payments still to come." },
  { id: "real-estate", label: "Real estate", icon: Building2, text: "Each property's equity, yield and cash flow, with its mortgage, rent and taxes." },
];

/** The app on a desktop and a phone, one tab for each of its worlds. */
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
    <div className="mx-auto mt-12 max-w-[1040px]">
      <div role="tablist" aria-label="The app" onKeyDown={onKeyDown} className="mx-auto grid max-w-sm grid-cols-2 gap-1 rounded-[28px] bg-sand p-1 sm:inline-flex sm:max-w-none sm:rounded-full">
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
            className={`inline-flex h-11 items-center justify-center gap-2 rounded-full px-4 text-[15px] transition-colors sm:px-5 ${
              i === active ? "bg-white font-semibold text-ink shadow-sm" : "font-medium text-ink-soft hover:text-ink"
            }`}
          >
            <t.icon className="h-4 w-4" aria-hidden /> {t.label}
          </button>
        ))}
      </div>

      {/* The panels share one cell, so changing tab never moves the page. */}
      <div className="mt-6 grid">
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
                className="h-auto w-full rounded-[clamp(6px,1vw,14px)] shadow-[0_40px_80px_-32px_rgba(28,25,23,0.45)]"
              />
              <div className="absolute bottom-0 right-0 w-[25%] rounded-[clamp(14px,3.6vw,40px)] bg-[#0d0c0b] p-[clamp(3px,0.75vw,8px)] shadow-[0_30px_60px_-20px_rgba(28,25,23,0.6)] ring-1 ring-white/10">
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
            <p className="mx-auto mt-8 max-w-md text-[17px] leading-relaxed text-ink-soft text-balance">{t.text}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[13px] text-faint">The people and figures in the pictures are invented.</p>
    </div>
  );
}
