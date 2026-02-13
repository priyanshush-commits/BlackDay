import { AnimatedSection } from "./animated-section";

export function Footer() {
  return (
    <footer className="w-full mt-16 pb-8">
      <AnimatedSection className="py-0">
        <div className="border-t border-primary/20 pt-8 text-center">
          <p className="text-sm text-foreground/60 glow">
            &copy; {new Date().getFullYear()} Amar Veeron Ko Naman. All memories reserved.
          </p>
        </div>
      </AnimatedSection>
    </footer>
  );
}
