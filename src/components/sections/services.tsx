import Image from 'next/image';
import Link from 'next/link';
import { services } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-secondary/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Core Services</h2>
          <p className="text-muted-foreground mt-2 text-lg max-w-3xl mx-auto">
            Tailored logistics solutions to power your business from local to global.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const serviceImage = PlaceHolderImages.find((img) => img.id === service.image);
            return (
              <Card key={service.slug} className="flex flex-col overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="flex-row items-center gap-4 pb-4">
                  <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="relative h-40 w-full mb-4 rounded-md overflow-hidden">
                    {serviceImage && (
                      <Image
                        src={serviceImage.imageUrl}
                        alt={serviceImage.description}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        data-ai-hint={serviceImage.imageHint}
                      />
                    )}
                  </div>
                  <p className="font-body text-foreground/80">{service.description}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="link" asChild className="font-bold text-accent p-0 hover:text-accent/80">
                    <Link href={`/services/${service.slug}`}>
                      Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
