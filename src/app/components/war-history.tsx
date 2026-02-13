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

const WarHistoryCard = ({ war, onSelectWar }: { war: War, onSelectWar: (war: War) => void }) => {
  return (
    <Card className="glassmorphism flex flex-col transition-all duration-300 hover:shadow-glow-primary hover:-translate-y-2">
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
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-headline mb-4 glow">
          India's War History (1947 – Present)
        </h2>
        <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
          Honoring the courage, sacrifice, and resilience of our armed forces
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {wars.map((war) => (
          <WarHistoryCard key={war.id} war={war} onSelectWar={setSelectedWar} />
        ))}
      </div>

      {selectedWar && (
        <AlertDialog open={!!selectedWar} onOpenChange={(open) => !open && setSelectedWar(null)}>
          <AlertDialogContent className="glassmorphism max-w-2xl">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-3xl font-headline text-primary">
                {selectedWar.title} ({selectedWar.period})
              </AlertDialogTitle>
            </AlertDialogHeader>
            <ScrollArea className="max-h-[60vh] mt-4 pr-6">
                <p className="text-base text-foreground/80 whitespace-pre-wrap">
                    {selectedWar.description}
                </p>
            </ScrollArea>
            <AlertDialogFooter className="mt-4">
              <AlertDialogAction onClick={() => setSelectedWar(null)}>Close</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}

      <div className="text-center mt-16">
        <p className="text-xl md:text-2xl font-headline italic text-primary/90 glow">
          Their valor echoes through time.
        </p>
      </div>
    </AnimatedSection>
  );
}
