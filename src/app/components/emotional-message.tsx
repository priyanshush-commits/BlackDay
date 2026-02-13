import { AnimatedSection } from "./animated-section";
import { Quote } from "lucide-react";

export function EmotionalMessage() {
  return (
    <AnimatedSection className="border-y border-primary/20 text-center">
      <Quote className="w-12 h-12 text-primary mx-auto mb-8" />
      <p className="text-xl md:text-2xl lg:text-3xl text-foreground/90 leading-relaxed max-w-4xl mx-auto">
        "Though we may be separated by the veil of silence, the melody of our shared moments plays on eternally in the chambers of the heart."
      </p>
    </AnimatedSection>
  );
}
