"use client";

import { useState } from "react";
import { AnimatedSection } from "./animated-section";
import { cn } from "@/lib/utils";

// Highly realistic Candle component, adapted for a grid
const RealisticCandle = ({
  isLit,
  onClick,
}: {
  isLit: boolean;
  onClick: () => void;
}) => (
  <div
    className="candle-grid-item"
    onClick={onClick}
    role="button"
    aria-pressed={isLit}
    aria-label="Toggle candle"
  >
    {/* Light Glow */}
    {isLit && (
      <div 
        className="absolute bottom-10 w-48 h-48 bg-primary/20 rounded-full blur-2xl -z-10 transition-opacity duration-1000"
        style={{ animation: 'glow-pulse 4s infinite ease-in-out' }}
      />
    )}
    
    {/* Candle Body */}
    <div className={cn("candle-body", isLit && "candle-body-lit")}>
      {/* Wick */}
      <div className={cn("wick", isLit && 'wick-lit')}></div>

      {/* Flame */}
      {isLit && (
        <div className="flame-container">
          <div className="flame-blue"></div>
          <div className="flame-red"></div>
          <div className="flame-orange"></div>
          <div className="flame-yellow"></div>
          <div className="flame-white"></div>
        </div>
      )}
    </div>
  </div>
);


export function CandleTribute() {
  const [litCandles, setLitCandles] = useState(Array(12).fill(false));

  const handleCandleClick = (index: number) => {
    const newLitCandles = [...litCandles];
    newLitCandles[index] = !newLitCandles[index];
    setLitCandles(newLitCandles);
  };

  const litCount = litCandles.filter(Boolean).length;

  return (
    <AnimatedSection>
      <div className="flex flex-col items-center text-center">
        <h2 className="text-4xl md:text-5xl font-headline mb-4 glow">
          Light a Candle
        </h2>
        <p className="text-lg text-foreground/80 mb-12">
          Click a candle to light it in tribute.
        </p>
        
        <div className="glassmorphism rounded-lg p-6 md:p-10 w-full max-w-md md:max-w-2xl">
            <div className="grid grid-cols-3 md:grid-cols-4 gap-x-2 md:gap-x-6 gap-y-8">
                {litCandles.map((isLit, index) => (
                    <RealisticCandle
                        key={index}
                        isLit={isLit}
                        onClick={() => handleCandleClick(index)}
                    />
                ))}
            </div>
        </div>

        <p className="mt-8 h-6 text-primary/80 italic text-lg">
            {litCount > 0 ? `${litCount} candle${litCount > 1 ? 's' : ''} lit in remembrance` : " "}
        </p>
        <p className="text-xl md:text-2xl font-headline italic text-primary/90 glow mt-6">
          In silence, their light still burns.
        </p>
      </div>
    </AnimatedSection>
  );
}
