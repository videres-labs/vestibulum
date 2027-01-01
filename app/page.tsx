import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/home/Hero";
import { Advisors, Assistant, Foresight, Get, Principles, Roadmap, WhatsNew, Worlds } from "@/components/home/sections";
import { Newsletter } from "@/components/Newsletter";
import { getChangelog } from "@/lib/changelog";

// The page reads top-down: the app itself, the three worlds it covers, working with an advisor, the
// rules it keeps, the assistant, its tools for what may come, how to get it, where it is going.
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Worlds />
        <Advisors />
        <Principles />
        <Assistant />
        <Foresight />
        <Get />
        <Roadmap />
        <WhatsNew entries={getChangelog().slice(0, 3)} />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
