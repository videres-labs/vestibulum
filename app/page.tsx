import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Assistant, Everything, Privacy } from "@/components/home/features";
import { Hero } from "@/components/home/Hero";
import { Closing, Foresight, Roadmap, Run, Tools, Together, WhatsNew } from "@/components/home/more";
import { getChangelog } from "@/lib/changelog";

// The page reads top-down: the app itself, what it covers, why it can be trusted, the assistant,
// who it is for, how far it looks, how to run it, its further tools, where it is going.
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Everything />
        <Privacy />
        <Assistant />
        <Together />
        <Foresight />
        <Run />
        <Tools />
        <Roadmap />
        <WhatsNew entries={getChangelog().slice(0, 3)} />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
