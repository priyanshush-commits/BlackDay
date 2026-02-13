import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { AnimatedSection } from "./animated-section";
import { Card, CardContent } from "@/components/ui/card";

export function PhotoGallery() {
  return (
    <AnimatedSection>
      <h2 className="text-4xl md:text-5xl font-headline text-center mb-12 glow">
        Gallery of Memories
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {PlaceHolderImages.map((image, index) => (
          <Card key={image.id} className="overflow-hidden group glassmorphism border-primary/20">
            <CardContent className="p-0">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                  data-ai-hint={image.imageHint}
                />
                <div className="absolute inset-0 bg-black/50 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-sm">{image.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </AnimatedSection>
  );
}
