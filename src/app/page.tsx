
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Mail } from 'lucide-react';
import { getTours } from '@/lib/data';
import TourCard from '@/components/tours/TourCard';
import { placeholderImages } from '@/lib/placeholder-images';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

export default async function Home() {
  const featuredTours = await getTours({ limit: 4 });
  const heroImage = placeholderImages.find(p => p.id === 'hero');

  return (
    <div className="flex flex-col">
      {/* Floating Enquiry Form */}
      <div className="fixed bottom-4 right-4 z-50">
        <Sheet>
          <SheetTrigger asChild>
            <Button size="lg" className="rounded-full shadow-lg bg-accent text-accent-foreground hover:bg-accent/90">
              <Mail className="mr-2 h-5 w-5" />
              Quick Enquiry
            </Button>
          </SheetTrigger>
          <SheetContent className="w-full sm:max-w-md">
             <SheetHeader>
                <SheetTitle className="sr-only">Quick Enquiry</SheetTitle>
                <CardDescription className="sr-only">Have a question? We'd love to hear from you.</CardDescription>
            </SheetHeader>
            <Card className="border-none shadow-none">
              <CardHeader>
                <CardTitle>Send Us a Message</CardTitle>
                <CardDescription>Have a question? We'd love to hear from you.</CardDescription>
              </CardHeader>
              <CardContent>
                <EnquiryForm />
              </CardContent>
            </Card>
          </SheetContent>
        </Sheet>
      </div>


      <section className="relative h-[50vh] md:h-[60vh] w-full">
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
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight">Your Next Adventure Awaits</h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            Unforgettable journeys to the world&apos;s most breathtaking destinations.
          </p>
          <form action="/tours" className="mt-8 flex w-full max-w-lg items-center space-x-2 rounded-full bg-white/90 p-2 shadow-lg backdrop-blur-sm">
            <Input
              name="search"
              type="search"
              placeholder="Search for a destination..."
              className="flex-grow bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 text-foreground"
            />
            <Button type="submit" size="icon" className="rounded-full bg-accent hover:bg-accent/90 text-accent-foreground">
              <Search className="h-5 w-5" />
            </Button>
          </form>
        </div>
      </section>
      
      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Featured Tours</h2>
            <p className="mt-2 text-lg text-muted-foreground">Handpicked experiences you won&apos;t want to miss.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild size="lg" className='bg-primary text-primary-foreground hover:bg-primary/90'>
              <Link href="/tours">Explore All Tours</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
