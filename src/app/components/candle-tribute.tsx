"use client";

import { useState } from "react";
import { AnimatedSection } from "./animated-section";
import { cn } from "@/lib/utils";

const CandleIcon = ({ lit }: { lit: boolean }) => (
  <div className="relative w-12 h-24">
    {lit && (
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-6">
        <div className="absolute bottom-0 w-full h-full bg-amber-300 rounded-t-full rounded-b-lg blur-[8px] animate-pulse"></div>
        <div className="absolute bottom-0 w-full h-full bg-orange-400 rounded-t-full rounded-b-lg blur-[3px]"></div>
        <div className="absolute bottom-0 w-3/4 h-3/4 left-1/2 -translate-x-1/2 bg-yellow-200 rounded-t-full rounded-b-lg blur-[1px]"></div>
      </div>
    )}
    <div className="absolute bottom-0 w-full h-16 bg-stone-200/80 rounded-t-md"></div>
    <div className="absolute bottom-0 w-full h-4 bg-stone-300/80"></div>
  </div>
);

export function CandleTribute() {
  const totalCandles = 24;
  const [litCandles, setLitCandles] = useState(Array(totalCandles).fill(false));

  const lightCandle = (index: number) => {
    if (litCandles[index]) return;
    const newLitCandles = [...litCandles];
    newLitCandles[index] = true;
    setLitCandles(newLitCandles);
  };

  const litCount = litCandles.filter(Boolean).length;

  return (
    <AnimatedSection>
      <div className="text-center">
        <h2 className="text-4xl md:text-5xl font-headline mb-4 glow">
          Light a Candle
        </h2>
        <p className="text-lg text-foreground/80 mb-8">
          Click a candle to light it in tribute. A small gesture of light in the darkness.
        </p>
        <p className="text-2xl font-bold text-primary mb-12 animate-pulse-heartbeat">
          {litCount} {litCount === 1 ? "tribute has" : "tributes have"} been made.
        </p>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-x-4 gap-y-8 justify-items-center">
        {litCandles.map((lit, index) => (
          <button
            key={index}
            onClick={() => lightCandle(index)}
            className={cn(
              "cursor-pointer transition-transform duration-300 hover:scale-110",
              lit && "cursor-default"
            )}
            aria-label={`Light candle ${index + 1}`}
          >
            <CandleIcon lit={lit} />
          </button>
        ))}
      </div>
    </AnimatedSection>
  );
}
