import { AnimatedSection } from "@/app/components/animated-section";
import { CandleTribute } from "@/app/components/candle-tribute";
import { EmotionalMessage } from "@/app/components/emotional-message";
import { Footer } from "@/app/components/footer";
import { Header } from "@/app/components/header";
import { HeroSection } from "@/app/components/hero-section";
import { QuoteSection } from "@/app/components/quote-section";
import { WarHistory } from "@/app/components/war-history";
import { WordsOfSolace } from "@/app/components/words-of-solace";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      <Header />
      <HeroSection />
      <EmotionalMessage />
      <WarHistory />
      <QuoteSection />
      <WordsOfSolace />
      <CandleTribute />
      <AnimatedSection className="text-center py-8">
        <p className="text-xl md:text-2xl font-headline italic text-primary/90 glow">
          Gone from sight, never from honor.
        </p>
      </AnimatedSection>
      <Footer />
    </main>
  );
}
