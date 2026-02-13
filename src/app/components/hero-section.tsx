"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { wait } from "@/lib/utils";

const TypingEffect = ({
  message,
  className,
}: {
  message: string;
  className?: string;
}) => {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    let ticker: NodeJS.Timeout;
    const handleTyping = async () => {
      setText(message.substring(0, text.length + 1));
      
      if (text === message) {
        await wait(3000); // Pause at the end
      }
    };

    ticker = setTimeout(handleTyping, 120);

    return () => clearTimeout(ticker);
  }, [text, message]);

  return <p className={cn(className, "border-r-2 border-r-primary")}>{text}</p>;
};

export function HeroSection() {
    const [subheadingVisible, setSubheadingVisible] = useState(false);
    const [typingVisible, setTypingVisible] = useState(false);

    useEffect(() => {
        const timer1 = setTimeout(() => setSubheadingVisible(true), 500);
        const timer2 = setTimeout(() => setTypingVisible(true), 1500);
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
        <span className="text-6xl md:text-8xl font-headline glow">🖤</span>
      </div>

      <h2
        className={cn(
          "text-xl md:text-2xl mt-4 text-foreground/80 font-body transition-opacity duration-1000",
          subheadingVisible ? "opacity-100" : "opacity-0"
        )}
      >
        In the quiet echoes of what was, we find the strength to remember.
      </h2>

      {typingVisible && (
          <TypingEffect
            message="Gone, but never forgotten."
            className="mt-8 text-lg md:text-xl text-primary font-mono"
          />
      )}

      <div className="absolute bottom-10 animate-bounce">
          <svg className="w-6 h-6 text-primary" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
      </div>
    </section>
  );
}
