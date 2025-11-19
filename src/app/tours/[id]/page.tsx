import { getTourById } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, Clock, Users, Globe, MapPin, CheckCircle2 } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export default async function TourDetailPage({ params }: { params: { id: string } }) {
  const tour = await getTourById(params.id);

  if (!tour) {
    notFound();
  }
  
  const mainImage = placeholderImages.find(p => p.id === tour.image);

  // For carousel - using all tour images as mock
  const tourPhotos = placeholderImages.filter(p => p.id.startsWith('tour-'));

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary mb-2">{tour.title}</h1>
          <div className="flex items-center gap-4 text-muted-foreground mb-6">
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              <span className="font-semibold">{tour.rating.toFixed(1)}</span>
              <span>({tour.reviews} reviews)</span>
            </div>
            <span>·</span>
            <span>{tour.category}</span>
          </div>

          <Carousel className="w-full mb-8">
            <CarouselContent>
              {mainImage && (
                <CarouselItem>
                  <Image
                    src={mainImage.imageUrl}
                    alt={tour.title}
                    width={800}
                    height={500}
                    className="w-full h-auto object-cover rounded-lg shadow-lg"
                    data-ai-hint={mainImage.imageHint}
                  />
                </CarouselItem>
              )}
               {tourPhotos.slice(0, 4).map((photo, index) => (
                <CarouselItem key={index}>
                   <Image
                    src={photo.imageUrl}
                    alt={`${tour.title} photo ${index + 1}`}
                    width={800}
                    height={500}
                    className="w-full h-auto object-cover rounded-lg shadow-lg"
                    data-ai-hint={photo.imageHint}
                  />
                </CarouselItem>
               ))}
            </CarouselContent>
            <CarouselPrevious className="ml-16" />
            <CarouselNext className="mr-16" />
          </Carousel>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-primary">Tour Highlights</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  {tour.details.highlights.map((highlight, index) => (
                    <li key={index}>{highlight}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-primary">Full Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground whitespace-pre-line">{tour.description}</p>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <aside className="lg:col-span-2">
          <div className="sticky top-24 space-y-6">
            <Card className="shadow-lg">
              <CardHeader>
                <p className="text-3xl font-bold text-primary">
                  ${tour.price.toFixed(2)} <span className="text-base font-normal text-muted-foreground">/ person</span>
                </p>
              </CardHeader>
              <CardContent>
                <Button className="w-full text-lg" size="lg">Book Now</Button>
                <Button variant="outline" className="w-full mt-3">Enquire About This Tour</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-primary">Tour Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-accent" />
                  <span>Duration: {tour.duration} hours</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-accent" />
                  <span>Group size: Up to {tour.groupSize} people</span>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-accent" />
                  <span>Languages: {tour.languages.join(', ')}</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-accent mt-1" />
                  <span>Meeting Point: {tour.details.meetingPoint}</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-primary">What's Included</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {tour.details.inclusions.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </aside>
      </div>
    </div>
  );
}
