import { Header } from "@/app/components/header";
import { HeroSection } from "@/app/components/hero-section";
import { EmotionalMessage } from "@/app/components/emotional-message";
import { MemoryTimeline } from "@/app/components/memory-timeline";
import { QuoteSection } from "@/app/components/quote-section";
import { CandleTribute } from "@/app/components/candle-tribute";
import { Footer } from "@/app/components/footer";
import { WarHistory } from "@/app/components/war-history";
import { WordsOfSolace } from "@/app/components/words-of-solace";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      <Header />
      <HeroSection />
      <EmotionalMessage />
      <WarHistory />
      <MemoryTimeline />
      <QuoteSection />
      <WordsOfSolace />
      <CandleTribute />
      <Footer />
    </main>
  );
}
