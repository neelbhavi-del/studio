
import Image from 'next/image';
import Link from 'next/link';
import { getTours } from '@/lib/data';
import { placeholderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default async function DestinationsPage() {
  const allTours = await getTours({ limit: 100 }); 

  // Get unique destinations from tours
  const destinations = allTours.reduce((acc, tour) => {
    const destinationName = tour.title.split(':')[0].split(',')[0].trim();
    if (!acc.find(d => d.name === destinationName)) {
      acc.push({
        name: destinationName,
        image: tour.image,
        url: `/tours?search=${encodeURIComponent(destinationName)}`
      });
    }
    return acc;
  }, [] as { name: string; image: string; url: string }[]);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline">Explore Our Destinations</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          From bustling cities to serene landscapes, your next adventure starts here.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {destinations.map((destination) => {
          const image = placeholderImages.find(p => p.id === destination.image);
          return (
            <Link href={destination.url} key={destination.name}>
              <Card className="overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl group">
                <div className="relative h-80">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={destination.name}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <h2 className="text-3xl font-bold text-white font-headline text-center p-4">
                      {destination.name}
                    </h2>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                      <Button variant="secondary" className="w-full opacity-0 group-hover:opacity-100 transition-opacity">
                        Explore Tours in {destination.name}
                      </Button>
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
