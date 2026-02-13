import { AnimatedSection } from "./animated-section";
import { Quote } from "lucide-react";

export function EmotionalMessage() {
  return (
    <AnimatedSection>
      <div className="glassmorphism rounded-lg p-8 md:p-12 text-center">
        <Quote className="w-12 h-12 text-primary mx-auto mb-4 transform -scale-x-100" />
        <p className="text-xl md:text-2xl lg:text-3xl font-light italic text-foreground/90 leading-relaxed">
          "Though we may be separated by the veil of silence, the melody of our shared moments plays on eternally in the chambers of the heart."
        </p>
      </div>
    </AnimatedSection>
  );
}
