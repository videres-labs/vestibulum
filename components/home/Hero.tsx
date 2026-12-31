import { ArrowDown } from "lucide-react";
import { Button } from "../ui";
import { Showcase } from "./Showcase";

export function Hero() {
  return (
    <section className="px-5 pt-14 text-center md:px-6 md:pt-24">
      <h1 className="font-display text-[clamp(40px,6vw,68px)] font-bold leading-[1.02] tracking-[-0.035em] text-balance">
        All of your wealth, <em>understood.</em>
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-[clamp(18px,1.7vw,21px)] leading-relaxed text-ink-soft text-balance">
        Portfolios, bank accounts and property in one <strong className="font-medium text-ink">private</strong>,{" "}
        <strong className="font-medium text-ink">open-source</strong> app that runs on your own machine.
      </p>
      <Button href="/#run" className="mt-8">
        Get Videres free <ArrowDown className="h-4 w-4" aria-hidden />
      </Button>
      <p className="mt-5 text-[15px] text-faint">Free · No account with us · AGPL v3</p>
      <Showcase />
    </section>
  );
}
