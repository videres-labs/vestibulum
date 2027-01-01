"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { NEWSLETTER_KEY, NEWSLETTER_URL } from "@/lib/site";
import { Eyebrow, Heading, Lede, WRAP } from "./ui";

// The app's own sign-up (videres_wealth, tool/newsletter.sql): a function that adds the address and
// answers the same whether it was there or not. The address is all that's sent.
async function subscribe(address: string): Promise<"done" | "invalid" | "unavailable"> {
  try {
    const answer = await fetch(`${NEWSLETTER_URL}/rest/v1/rpc/newsletter_subscribe`, {
      method: "POST",
      headers: { apikey: NEWSLETTER_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ address }),
      signal: AbortSignal.timeout(15_000),
    });
    if (answer.ok) return "done";
    // The table's check refused it (Postgres' check_violation).
    const { code } = await answer.json();
    return code === "23514" ? "invalid" : "unavailable";
  } catch {
    return "unavailable";
  }
}

const MESSAGES = {
  done: "Thank you: you'll hear from us when there's something new.",
  invalid: "Enter a valid email address.",
  unavailable: "It wasn't sent: check your connection and try again.",
};

export function Newsletter() {
  const [state, setState] = useState<"idle" | "sending" | keyof typeof MESSAGES>("idle");
  if (!NEWSLETTER_URL || !NEWSLETTER_KEY) return null;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const address = String(new FormData(event.currentTarget).get("email")).trim();
    setState("sending");
    setState(await subscribe(address));
  }

  const message = state === "idle" || state === "sending" ? "" : MESSAGES[state];
  return (
    <section id="newsletter" className="bg-sand">
      <div className={`${WRAP} grid items-center gap-10 py-20 md:py-24 lg:grid-cols-2 lg:gap-20`}>
        <div>
          <Eyebrow>Newsletter</Eyebrow>
          <Heading>Hear about what&apos;s new.</Heading>
          <Lede>An email when something new arrives in Videres.</Lede>
        </div>
        <div>
          {state !== "done" && (
            <form onSubmit={submit}>
              <label htmlFor="newsletter-email" className="block text-[15px] font-semibold">Your email address</label>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-describedby="newsletter-notice"
                  className="min-h-12 min-w-0 rounded-[3px] border border-ink/25 bg-paper px-4 text-[16px] text-ink placeholder:text-faint sm:flex-1"
                />
                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-[3px] bg-ink px-6 text-[15px] font-semibold text-cream transition-colors hover:bg-[#35302b] disabled:cursor-default disabled:opacity-60"
                >
                  Subscribe <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
              <p id="newsletter-notice" className="mt-3 text-[14px] leading-relaxed text-ink-soft">
                It&apos;s all that&apos;s sent, it&apos;s kept on Videres&apos; database and used for this alone.
              </p>
            </form>
          )}
          <p role="status" className={`font-semibold ${state === "done" ? "text-[18px]" : message ? "mt-3 text-[15px]" : ""}`}>{message}</p>
        </div>
      </div>
    </section>
  );
}
