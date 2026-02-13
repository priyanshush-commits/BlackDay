import { AnimatedSection } from "./animated-section";

const AshokaChakra = () => (
  <svg
    className="ashoka-chakra"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
  >
    <circle cx="50" cy="50" r="45" fill="none" stroke="hsl(var(--primary) / 0.1)" strokeWidth="1" />
    <circle cx="50" cy="50" r="20" fill="none" stroke="hsl(var(--primary) / 0.1)" strokeWidth="1" />
    <g>
      {[...Array(24)].map((_, i) => (
        <line
          key={i}
          x1="50"
          y1="50"
          x2="50"
          y2="5"
          stroke="hsl(var(--primary) / 0.1)"
          strokeWidth="1"
          transform={`rotate(${i * 15}, 50, 50)`}
        />
      ))}
    </g>
  </svg>
);


export function EmotionalMessage() {
  return (
    <AnimatedSection className="relative text-center border-y border-primary/10 overflow-hidden py-24 md:py-32">
        <AshokaChakra />
        <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-headline mb-4 glow">
                Amar Veeron Ko Naman
            </h2>
            <h3 className="text-xl md:text-2xl font-headline italic text-foreground/80 mb-10">
                Their courage lives beyond time.
            </h3>

            <div className="max-w-4xl mx-auto">
              <p className="text-lg md:text-xl text-foreground/90 leading-relaxed whitespace-pre-line">
                  {`They stood at the borders so we could sleep in peace.
Their sacrifice is etched into the soul of our nation.
Every drop of their courage strengthens the tricolor we salute.
Today, we bow our heads not in sorrow alone,
but in pride, gratitude, and eternal respect.`}
              </p>
            </div>

            <div className="w-32 h-px bg-primary/50 mx-auto mt-12 shadow-glow-primary"></div>
            
            <p className="text-xl md:text-2xl font-headline italic text-primary/90 glow mt-12">
              Forever in the heart of the nation.
            </p>
        </div>
    </AnimatedSection>
  );
}
