import { AnimatedSection } from "./animated-section";

export function Footer() {
  return (
    <footer className="w-full pb-8">
      <AnimatedSection className="py-0">
        <div className="border-t border-primary/20 pt-8 text-center">
          <p className="text-sm text-foreground/60 glow">
            🖤 Black Day Memorial 🖤
          </p>
        </div>
      </AnimatedSection>
    </footer>
  );
}
