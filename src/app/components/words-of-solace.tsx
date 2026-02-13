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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {solaceMessages.slice(0, 3).map((message, index) => (
          <div
            key={index}
            className="glassmorphism rounded-lg p-8 flex items-center justify-center text-center h-48 transition-all duration-300 hover:shadow-glow-primary hover:-translate-y-2"
          >
            <p className="text-lg italic text-foreground/90">{message}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 lg:w-2/3 lg:mx-auto">
        {solaceMessages.slice(3).map((message, index) => (
            <div
                key={index + 3}
                className="glassmorphism rounded-lg p-8 flex items-center justify-center text-center h-48 transition-all duration-300 hover:shadow-glow-primary hover:-translate-y-2"
            >
                <p className="text-lg italic text-foreground/90">{message}</p>
            </div>
        ))}
      </div>
    </AnimatedSection>
  );
}