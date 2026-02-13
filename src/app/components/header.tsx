"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ThemeSwitcher } from "./theme-switcher";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "py-2 glassmorphism" : "py-4"
      )}
    >
      <div className="container mx-auto flex justify-between items-center px-4">
        <div>
          <Link href="/" className="text-xl font-headline font-bold transition-colors hover:text-primary">
            Amar Veeron Ko Naman
          </Link>
          <p className="text-xs text-foreground/70 italic">
            Honoring the courage, sacrifice, and eternal spirit of our soldiers.
          </p>
        </div>
        <ThemeSwitcher />
      </div>
    </header>
  );
}
