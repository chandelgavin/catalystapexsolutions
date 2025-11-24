import { services } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const serviceImage = PlaceHolderImages.find((img) => img.id === service.image);

  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1 py-16 md:py-24">
        <div className="container">
          <Button variant="ghost" asChild className="mb-8">
            <Link href="/#services">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Services
            </Link>
          </Button>
          <article className="max-w-4xl mx-auto">
            <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden mb-8 shadow-lg">
              {serviceImage && (
                <Image
                  src={serviceImage.imageUrl}
                  alt={service.title}
                  fill
                  className="object-cover"
                  data-ai-hint={serviceImage.imageHint}
                />
              )}
               <div className="absolute inset-0 bg-primary/30" />
            </div>
            <div className="flex items-center gap-4 mb-4">
               <div className="bg-primary text-primary-foreground p-4 rounded-lg">
                <service.icon className="w-8 h-8" />
              </div>
              <h1 className="font-headline text-3xl md:text-5xl font-bold text-primary">{service.title}</h1>
            </div>
            <div className="prose prose-lg max-w-none font-body text-foreground/90">
              <p>{service.longDescription}</p>
              <p className="mt-4">
                Further details would elaborate on the specific processes, benefits, and case studies related to {service.title.toLowerCase()}. This section could include information on technology used, compliance standards met, and testimonials from clients who have successfully utilized this service.
              </p>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
