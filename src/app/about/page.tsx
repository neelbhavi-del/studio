
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Globe, Compass } from 'lucide-react';

export default function AboutUsPage() {
  const aboutImage = placeholderImages.find(p => p.id === 'about-us');

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline">About World Adventure Holidays</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Crafting unforgettable journeys to the world's most breathtaking destinations.
            </p>
          </div>

          <Card className="mb-12 shadow-lg overflow-hidden">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                width={1200}
                height={500}
                className="w-full h-64 object-cover"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold text-primary mb-4">Our Story</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p>
                  Founded in 2024, World Adventure Holidays was born from a simple yet powerful idea: to make extraordinary travel accessible to everyone. Our founders, a group of passionate explorers and travel industry veterans, believed that adventure isn't just about the places you go, but the experiences you have and the memories you create.
                </p>
                <p>
                  We started with a handful of tours, a commitment to authentic experiences, and a dedication to outstanding customer service. Today, we offer curated adventures across the globe, from the ancient wonders of Rome to the vibrant culture of Kyoto. Our mission remains the same: to help you discover the world, one unforgettable adventure at a time.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary font-headline">Why Travel With Us?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-card p-6 rounded-lg shadow-md">
              <Compass className="w-12 h-12 mx-auto text-accent mb-4" />
              <h3 className="text-xl font-semibold text-primary mb-2">Expertly Crafted Tours</h3>
              <p className="text-muted-foreground">
                Every itinerary is meticulously planned by our travel experts to ensure a seamless and enriching experience.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-md">
              <Users className="w-12 h-12 mx-auto text-accent mb-4" />
              <h3 className="text-xl font-semibold text-primary mb-2">Passionate Local Guides</h3>
              <p className="text-muted-foreground">
                Our guides are not just experts; they are storytellers who bring each destination to life with local insights.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-md">
              <Globe className="w-12 h-12 mx-auto text-accent mb-4" />
              <h3 className="text-xl font-semibold text-primary mb-2">Sustainable & Responsible</h3>
              <p className="text-muted-foreground">
                We are committed to responsible tourism that respects local cultures and protects the environment.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
