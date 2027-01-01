import type { Metadata } from "next";
import { ChangelogEntryCard } from "@/components/ChangelogEntryCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Eyebrow, Lede, WRAP } from "@/components/ui";
import { Newsletter } from "@/components/Newsletter";
import { getChangelog } from "@/lib/changelog";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Every change to Videres, newest first.",
};

export default function ChangelogPage() {
  const entries = getChangelog();

  return (
    <>
      <Header />
      <main className={`${WRAP} pb-24 pt-16 md:pt-24`}>
        <Eyebrow>Changelog</Eyebrow>
        <h1 className="font-display text-[clamp(38px,5vw,60px)] font-bold leading-[1.05] tracking-[-0.03em]">What&apos;s new</h1>
        <Lede>Every change worth knowing about, newest first.</Lede>
        <div className="mt-14 border-b border-line">
          {entries.length === 0 ? (
            <p className="border-t border-line py-10 text-muted">Nothing here yet.</p>
          ) : (
            entries.map((e) => <ChangelogEntryCard key={e.slug} entry={e} />)
          )}
        </div>
      </main>
      <Newsletter />
      <Footer closing={false} />
    </>
  );
}
