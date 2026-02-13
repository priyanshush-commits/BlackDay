import { AnimatedSection } from "./animated-section";
import { cn } from "@/lib/utils";
import { Calendar, Clock, Milestone } from "lucide-react";

const timelineEvents = [
  {
    year: "A Beginning",
    title: "First Encounter",
    description: "A moment that sparked a journey, unforeseen and profound.",
    icon: <Milestone />,
  },
  {
    year: "Shared Laughter",
    title: "Days of Joy",
    description: "Countless days filled with shared smiles and echoing laughter.",
    icon: <Clock />,
  },
  {
    year: "A Turning Point",
    title: "The Unforgettable Day",
    description: "A single day that reshaped the landscape of our lives forever.",
    icon: <Calendar />,
  },
  {
    year: "Endless Echoes",
    title: "Legacy Lives On",
    description: "Though moments pass, the echoes of a beautiful soul resonate endlessly.",
    icon: <Milestone />,
  },
];

export function MemoryTimeline() {
  return (
    <AnimatedSection>
      <h2 className="text-4xl md:text-5xl font-headline text-center mb-16 glow">
        A Walk Through Time
      </h2>
      <div className="relative wrap overflow-hidden p-10 h-full">
        <div className="absolute left-1/2 -translate-x-1/2 h-full border-2 border-primary/30 rounded-full"></div>
        {timelineEvents.map((event, index) => (
          <div
            key={index}
            className={cn(
              "mb-8 flex justify-between items-center w-full",
              index % 2 === 0 ? "flex-row-reverse left-timeline" : "right-timeline"
            )}
          >
            <div className="order-1 w-5/12"></div>
            <div className="z-20 flex items-center order-1 bg-primary shadow-xl w-12 h-12 rounded-full">
              <div className="h-full w-full text-primary-foreground flex items-center justify-center">
                {event.icon}
              </div>
            </div>
            <div className="order-1 glassmorphism rounded-lg shadow-xl w-5/12 px-6 py-4">
              <p className="mb-2 text-sm font-bold text-primary">{event.year}</p>
              <h3 className="mb-3 font-bold text-foreground text-xl">{event.title}</h3>
              <p className="text-sm leading-snug tracking-wide text-foreground/80 text-opacity-100">
                {event.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
