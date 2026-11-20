import { Footer, Header } from "@/components/Chrome";
import { ChangelogPreview, Community, Features, Hero, Install, Principles, Roadmap } from "@/components/sections";
import { getChangelog } from "@/lib/changelog";

// The page reads top-down: what it is, what it does, how to run it, the rules it keeps, where it
// is going, what changed lately, and where to find the people behind it.
export default function Home() {
  const latest = getChangelog().slice(0, 3);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <Install />
        <Principles />
        <Roadmap />
        <ChangelogPreview entries={latest} />
        <Community />
      </main>
      <Footer />
    </>
  );
}
