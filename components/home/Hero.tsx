import { APP_DOWNLOAD_URL } from "@/lib/site";
import { Button, WRAP } from "../ui";
import { Showcase } from "./Showcase";

/** Dark as the app's own banners, the app itself rising out of it onto the paper. */
export function Hero() {
  return (
    <section className="bg-ink text-cream">
      <div className={`${WRAP} grid gap-8 pt-14 md:pt-20 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-16`}>
        <h1 className="font-display text-[clamp(42px,6.4vw,78px)] font-bold leading-[1.02] tracking-[-0.03em]">
          All of your wealth, <em className="text-gold-soft">understood.</em>
        </h1>
        <div className="lg:pb-3">
          <p className="text-[18px] leading-relaxed text-cream/75">
            Portfolios, bank accounts and property in one open-source app that keeps everything on
            your device.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/#get" tone="gold">Get Videres</Button>
            <Button href="/#features" tone="lineLight">See what it does</Button>
          </div>
          <p className="mt-5 text-[14px] text-cream/55">{!APP_DOWNLOAD_URL && "Coming soon · "}Free · No account · No server</p>
        </div>
      </div>
      <Showcase />
    </section>
  );
}
