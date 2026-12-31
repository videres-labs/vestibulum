import type { Metadata } from "next";
import { ChangelogEntryCard } from "@/components/ChangelogEntryCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getChangelog } from "@/lib/changelog";
import { RELEASES_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Every change to Videres, newest first.",
};

export default function ChangelogPage() {
  const entries = getChangelog();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 pb-28 pt-16 md:pt-24">
        <div className="mb-14 text-center">
          <h1 className="font-display text-[clamp(38px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.03em]">
            What&apos;s <em>new.</em>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-[17px] leading-relaxed text-ink-soft">
            Every change worth knowing about, newest first. The releases themselves, with the version
            of each service, are on{" "}
            <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" className="text-gold-dark underline underline-offset-4">
              GitHub
            </a>
            .
          </p>
        </div>
        {entries.length === 0 ? (
          <p className="text-center text-muted">Nothing here yet.</p>
        ) : (
          <div className="space-y-5">{entries.map((e) => <ChangelogEntryCard key={e.slug} entry={e} />)}</div>
        )}
      </main>
      <Footer />
    </>
  );
}
