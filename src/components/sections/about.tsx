import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function AboutSection() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-us-image');
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">About Catalyst Apex Solutions</h2>
          <p className="text-muted-foreground mt-2 text-lg max-w-3xl mx-auto">
            Your trusted partner in navigating the complexities of global and domestic logistics.
          </p>
        </div>
        <Card className="overflow-hidden shadow-lg">
          <div className="grid md:grid-cols-2 items-center">
            <div className="p-8 md:p-12">
              <h3 className="font-headline text-2xl font-semibold text-primary mb-4">Our Mission</h3>
              <p className="font-body text-base md:text-lg text-foreground/80 mb-4">
                At Catalyst Apex Solutions, we are dedicated to providing innovative and reliable logistics services that drive success for our clients. We leverage cutting-edge technology and a vast network to offer seamless sourcing, warehousing, and transportation solutions, both within India and across international borders.
              </p>
              <p className="font-body text-base md:text-lg text-foreground/80">
                Our team of experts is committed to excellence, ensuring your supply chain is not just a process, but a powerful asset for your business growth. We believe in building lasting partnerships based on trust, transparency, and tailored support.
              </p>
            </div>
            <div className="relative h-64 md:h-full w-full">
              {aboutImage && (
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={aboutImage.imageHint}
                />
              )}
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
