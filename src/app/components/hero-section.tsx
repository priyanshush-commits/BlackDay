"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function HeroSection() {
    const [subheadingVisible, setSubheadingVisible] = useState(false);
    const [quoteVisible, setQuoteVisible] = useState(false);

    useEffect(() => {
        const timer1 = setTimeout(() => setSubheadingVisible(true), 500);
        const timer2 = setTimeout(() => setQuoteVisible(true), 1500);
        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    }, []);

  return (
    <section className="w-full h-screen flex flex-col justify-center items-center text-center px-4 relative">
      <div className="flex items-center space-x-4">
        <h1 className="text-6xl md:text-8xl font-headline glow animate-pulse-heartbeat">
          Black Day
        </h1>
        <div 
          className="text-6xl md:text-8xl relative animate-pulse-heartbeat" 
          style={{ filter: 'drop-shadow(0 0 15px hsl(var(--accent))) drop-shadow(0 0 5px black)' }}
        >
          🖤
        </div>
      </div>

      <h2
        className={cn(
          "text-lg md:text-xl mt-6 text-foreground/70 font-headline italic transition-opacity duration-1000",
          subheadingVisible ? "opacity-100" : "opacity-0"
        )}
      >
        A day of remembrance, reflection, and silent tribute
      </h2>
      
      <div className={cn(
          "mt-8 max-w-xl w-full transition-opacity duration-1000",
          quoteVisible ? "opacity-100" : "opacity-0"
        )}>
        <div className="glassmorphism rounded-lg px-6 py-4">
            <p className="text-md md:text-lg italic text-foreground/90">
            "Some wounds never heal... they just learn to exist in silence."
            </p>
        </div>
      </div>


      <div className="absolute bottom-10 animate-bounce">
          <svg className="w-6 h-6 text-primary" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
      </div>
    </section>
  );
}
