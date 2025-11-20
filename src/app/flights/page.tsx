
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plane } from 'lucide-react';

export default function FlightsPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline">Book Your Flight</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Find the best deals on flights to your next adventure.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plane className="w-6 h-6 text-accent" />
            <span>Flight Search</span>
          </CardTitle>
          <CardDescription>
            Enter your travel details to find available flights.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="from">From</Label>
              <Input id="from" placeholder="e.g., New York (JFK)" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="to">To</Label>
              <Input id="to" placeholder="e.g., Paris (CDG)" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="departure">Departure Date</Label>
              <Input id="departure" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="return">Return Date</Label>
              <Input id="return" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="passengers">Passengers</Label>
              <Select defaultValue="1">
                <SelectTrigger id="passengers">
                  <SelectValue placeholder="Select passengers" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Adult</SelectItem>
                  <SelectItem value="2">2 Adults</SelectItem>
                  <SelectItem value="3">3 Adults</SelectItem>
                  <SelectItem value="4">4 Adults</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="class">Class</Label>
              <Select defaultValue="economy">
                <SelectTrigger id="class">
                  <SelectValue placeholder="Select class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="economy">Economy</SelectItem>
                  <SelectItem value="premium">Premium Economy</SelectItem>
                  <SelectItem value="business">Business</SelectItem>
                  <SelectItem value="first">First</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="sm:col-span-2 text-right">
              <Button type="submit" size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Search Flights
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
