import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import type { Tour } from '@/types';
import { placeholderImages } from '@/lib/placeholder-images';

interface TourCardProps {
  tour: Tour;
}

export default function TourCard({ tour }: TourCardProps) {
  const image = placeholderImages.find(p => p.id === tour.image);
  
  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <Link href={`/tours/${tour.id}`} className="flex flex-col h-full">
        <CardHeader className="p-0 relative">
          {image && (
            <Image
              src={image.imageUrl}
              alt={tour.title}
              width={600}
              height={400}
              className="w-full h-48 object-cover"
              data-ai-hint={image.imageHint}
            />
          )}
          <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground">{tour.category}</Badge>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="text-lg font-bold leading-tight mb-2 h-14 line-clamp-2 font-headline">{tour.title}</CardTitle>
          <div className="flex items-center text-sm text-muted-foreground">
            <Star className="w-4 h-4 mr-1 text-yellow-500 fill-yellow-500" />
            <span className="font-semibold">{tour.rating.toFixed(1)}</span>
            <span className="ml-1">({tour.reviews} reviews)</span>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center">
            <p className="text-xl font-bold text-primary">${tour.price.toFixed(2)}</p>
            <span className="text-sm text-muted-foreground">per person</span>
        </CardFooter>
      </Link>
    </Card>
  );
}
