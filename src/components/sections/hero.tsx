import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <section id="home" className="relative h-[calc(100vh-4rem)] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-primary/40 dark:bg-primary/70" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground">
        <div className="container">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight drop-shadow-md">
            Catalyst Apex Solutions
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl font-body leading-relaxed drop-shadow">
            Pioneering intelligent logistics for a seamlessly connected world. Your vision, our mission, delivered.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" asChild className="font-bold bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="#services">Explore Services</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="font-bold bg-background/20 backdrop-blur-sm border-primary-foreground text-primary-foreground hover:bg-background/30">
              <Link href="#contact">Get a Quote</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
