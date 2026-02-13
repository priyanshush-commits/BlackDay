"use client";

import { useState } from "react";
import { AnimatedSection } from "./animated-section";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Highly realistic Candle component with CSS animations
const RealisticCandle = ({ isLit, showSmoke }: { isLit: boolean; showSmoke: boolean }) => (
  // The candle itself is always present, just its state (lit/unlit) changes.
  // The AnimatedSection handles the initial fade-in of the whole section.
  <div className="relative w-24 h-64 flex items-center justify-center">
    {/* Light Glow */}
    {isLit && (
      <div 
        className="absolute bottom-12 w-64 h-64 bg-primary/20 rounded-full blur-2xl -z-10"
        style={{ animation: 'glow-pulse 4s infinite ease-in-out' }}
      />
    )}
    
    {/* Candle Body */}
    <div className="candle-body">
      {/* Inner glow for wax */}
      <div className="absolute top-0 w-full h-8 bg-gradient-to-b from-yellow-200/20 to-transparent rounded-t-lg blur-sm"></div>
      
      {/* Melted wax drips */}
      <div className="absolute top-2 -right-1 w-2 h-8 bg-stone-100/60 rounded-b-full blur-xs shadow-inner"></div>
      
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

      {/* Smoke */}
      {showSmoke && (
        <div className="smoke-container">
          <div className="smoke-puff"></div>
        </div>
      )}
    </div>
  </div>
);


export function CandleTribute() {
  const [isLit, setIsLit] = useState(false);
  const [showSmoke, setShowSmoke] = useState(false);
  const [messageVisible, setMessageVisible] = useState(false);

  const handleToggleCandle = () => {
    if (isLit) {
        setIsLit(false);
        setMessageVisible(false);
        setShowSmoke(true);
        // Clean up smoke state after animation so it doesn't re-render if component updates
        setTimeout(() => setShowSmoke(false), 2000); 
    } else {
        setShowSmoke(false); // Clear any lingering smoke if button is clicked fast
        setIsLit(true);
        setMessageVisible(true);
        setTimeout(() => setMessageVisible(false), 4000); // message lasts 4s
    }
  };


  return (
    <AnimatedSection>
      <div className="flex flex-col items-center text-center">
        <h2 className="text-4xl md:text-5xl font-headline mb-4 glow">
          A Silent Tribute
        </h2>
        <p className="text-lg text-foreground/80 mb-12">
          Light a candle to join in a moment of silent remembrance.
        </p>
        
        <div className="relative h-64 flex items-center justify-center">
            <RealisticCandle isLit={isLit} showSmoke={showSmoke} />
        </div>

        <Button 
            onClick={handleToggleCandle} 
            variant="outline" 
            className="mt-12 glassmorphism hover:shadow-glow-primary hover:text-primary transition-all duration-300 px-8 py-6 text-lg"
            aria-live="polite"
        >
          {isLit ? 'Extinguish the Flame' : 'Light a Candle'}
        </Button>

        <p className={cn(
            "mt-6 h-6 text-foreground/70 italic transition-opacity duration-1000",
            messageVisible ? 'opacity-100' : 'opacity-0'
        )}>
            "In silence, we remember."
        </p>
      </div>
    </AnimatedSection>
  );
}
