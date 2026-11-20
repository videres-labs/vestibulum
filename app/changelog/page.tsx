import type { Metadata } from "next";
import { Footer, Header } from "@/components/Chrome";
import { ChangelogEntryCard } from "@/components/sections";
import { Eyebrow } from "@/components/ui";
import { getChangelog } from "@/lib/changelog";
import { RELEASES_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Every change to PortfoliAI, newest first.",
};

export default function ChangelogPage() {
  const entries = getChangelog();

  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <Eyebrow>Changelog</Eyebrow>
        <h1 className="font-display text-[clamp(30px,4vw,48px)] font-black tracking-tight leading-[1.1] mb-3">
          What&apos;s new in PortfoliAI
        </h1>
        <p className="text-[14px] font-light text-muted mb-10 max-w-lg">
          Every change worth knowing about, newest first. The releases themselves, with the version
          of each service, are on{" "}
          <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 text-gold-dark">
            GitHub
          </a>
          .
        </p>
        {entries.length === 0 ? (
          <p className="text-[14px] text-muted">Nothing here yet.</p>
        ) : (
          entries.map((e) => <ChangelogEntryCard key={e.slug} entry={e} />)
        )}
      </main>
      <Footer />
    </>
  );
}
