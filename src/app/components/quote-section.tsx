"use client";

import { useState, useEffect } from "react";
import { AnimatedSection } from "./animated-section";
import { cn } from "@/lib/utils";

const quotes = [
  "What is grief, if not love persevering?",
  "The song is ended, but the melody lingers on...",
  "To live in hearts we leave behind is not to die.",
  "Some birds are not meant to be caged, their feathers are too bright.",
];

export function QuoteSection() {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setCurrentQuoteIndex((prevIndex) => (prevIndex + 1) % quotes.length);
        setIsFading(false);
      }, 1000);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatedSection>
      <div className="text-center h-24 flex items-center justify-center">
        <p
          className={cn(
            "text-2xl md:text-3xl font-headline italic text-foreground/80 transition-opacity duration-1000",
            isFading ? "opacity-0" : "opacity-100"
          )}
        >
          &ldquo;{quotes[currentQuoteIndex]}&rdquo;
        </p>
      </div>
    </AnimatedSection>
  );
}
