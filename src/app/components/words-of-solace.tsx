"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { AnimatedSection } from "./animated-section";

const solaceMessages = [
  "They stood fearless so we could live in peace.",
  "Their sacrifice is written in the soul of our nation.",
  "In silence, we remember their courage.",
  "Heroes never truly leave — they live in our pride.",
  "Their duty was service. Our duty is remembrance.",
];

export function WordsOfSolace() {
  return (
    <AnimatedSection>
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-headline mb-4 glow">
          Words of Solace
        </h2>
      </div>

      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {solaceMessages.map((message, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-2">
                <div
                  className="glassmorphism rounded-lg p-8 flex items-center justify-center text-center h-48 transition-all duration-300 hover:shadow-glow-primary hover:-translate-y-2"
                >
                  <p className="text-lg italic text-foreground/90">{message}</p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="inline-flex left-4 sm:-left-12 hover:shadow-glow-primary transition-shadow duration-300" />
        <CarouselNext className="inline-flex right-4 sm:-right-12 hover:shadow-glow-primary transition-shadow duration-300" />
      </Carousel>
      <div className="text-center mt-16">
        <p className="text-xl md:text-2xl font-cursive text-primary/90 glow">
            Memory is our eternal salute.
        </p>
      </div>
    </AnimatedSection>
  );
}
