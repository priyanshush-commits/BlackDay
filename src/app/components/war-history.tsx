"use client";

import { useState } from "react";
import { AnimatedSection } from "./animated-section";
import { wars, War } from "@/app/data/wars";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const WarHistoryCard = ({ war, onSelectWar }: { war: War, onSelectWar: (war: War) => void }) => {
  return (
    <Card className="glassmorphism flex h-full flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-glow-primary">
      <CardHeader>
        <CardTitle className="text-2xl font-headline text-primary">{war.title}</CardTitle>
        <CardDescription>{war.period}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-foreground/80 line-clamp-4">
          {war.description}
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="outline" onClick={() => onSelectWar(war)}>
          Read More
        </Button>
      </CardFooter>
    </Card>
  );
};


export function WarHistory() {
  const [selectedWar, setSelectedWar] = useState<War | null>(null);

  return (
    <AnimatedSection>
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-headline mb-4 glow md:text-5xl">
          India's War History (1947 – Present)
        </h2>
        <p className="mx-auto max-w-3xl text-lg text-foreground/80">
          Honoring the courage, sacrifice, and resilience of our armed forces
        </p>
      </div>

      <Carousel
        opts={{
          align: "start",
          loop: false,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-8">
          {wars.map((war) => (
            <CarouselItem key={war.id} className="pl-8 md:basis-1/2 lg:basis-1/3">
              <WarHistoryCard war={war} onSelectWar={setSelectedWar} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="inline-flex left-4 sm:-left-12 hover:shadow-glow-primary transition-shadow duration-300" />
        <CarouselNext className="inline-flex right-4 sm:-right-12 hover:shadow-glow-primary transition-shadow duration-300" />
      </Carousel>

      {selectedWar && (
        <AlertDialog open={!!selectedWar} onOpenChange={(open) => !open && setSelectedWar(null)}>
          <AlertDialogContent className="glassmorphism max-w-2xl">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-3xl font-headline text-primary">
                {selectedWar.title} ({selectedWar.period})
              </AlertDialogTitle>
            </AlertDialogHeader>
            <ScrollArea className="mt-4 max-h-[60vh] pr-6">
                <p className="whitespace-pre-wrap text-base text-foreground/80">
                    {selectedWar.description}
                </p>
            </ScrollArea>
            <AlertDialogFooter className="mt-4">
              <AlertDialogAction onClick={() => setSelectedWar(null)}>Close</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </AnimatedSection>
  );
}
