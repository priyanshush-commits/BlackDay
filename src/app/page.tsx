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
      <AnimatedSection className="text-center py-24 relative">
        <div className="absolute inset-0 -z-10 bg-radial-glow-primary"></div>
        <h2 className="text-4xl md:text-5xl font-headline italic text-primary/90 glow">
          Forever in our hearts
        </h2>
        <p className="mt-6 text-base text-foreground/70 max-w-lg mx-auto">
          This tribute is dedicated to all those who were lost and to those who carry their memory forward.
        </p>
      </AnimatedSection>
      <Footer />
    </main>
  );
}
