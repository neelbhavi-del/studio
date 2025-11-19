'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { generateItineraryAction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Wand2, Share2, Download, Edit } from 'lucide-react';

const formSchema = z.object({
  destination: z.string().min(2, { message: 'Destination must be at least 2 characters.' }),
  startDate: z.string().refine((val) => !isNaN(Date.parse(val)), { message: 'Invalid start date.' }),
  endDate: z.string().refine((val) => !isNaN(Date.parse(val)), { message: 'Invalid end date.' }),
  interests: z.string().min(3, { message: 'Please list at least one interest.' }),
  budget: z.enum(['low', 'medium', 'high']),
});

export default function ItineraryBuilderPage() {
  const [itinerary, setItinerary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      destination: '',
      startDate: '',
      endDate: '',
      interests: '',
      budget: 'medium',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setItinerary(null);
    try {
      const result = await generateItineraryAction(values);
      if (result.error) {
        setError(result.error);
      } else {
        setItinerary(result.itinerary ?? null);
      }
    } catch (e) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline">AI Itinerary Builder</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Craft your perfect trip in minutes. Just tell us where you're going, your dates, interests, and budget, and our AI will create a personalized itinerary for you.
        </p>
      </div>

      <div className="grid md:grid-cols-12 gap-8">
        <div className="md:col-span-4">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Plan Your Trip</CardTitle>
              <CardDescription>Fill in the details below to get started.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="destination"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Destination</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Paris, France" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="startDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Start Date</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="endDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>End Date</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="interests"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Interests</FormLabel>
                        <FormControl>
                          <Textarea placeholder="e.g., history, food, hiking" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="budget"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Budget</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a budget level" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="low">Budget-friendly</SelectItem>
                            <SelectItem value="medium">Standard</SelectItem>
                            <SelectItem value="high">Luxury</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Wand2 className="mr-2 h-4 w-4" />
                        Generate Itinerary
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-8">
          <Card className="min-h-[500px]">
            <CardHeader className='flex-row justify-between items-center'>
               <div>
                <CardTitle>Your Personalized Itinerary</CardTitle>
                <CardDescription>
                  {itinerary ? "Here is your generated travel plan." : "Your itinerary will appear here."}
                </CardDescription>
               </div>
               {itinerary && (
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm"><Edit className="mr-2 h-4 w-4"/> Edit</Button>
                    <Button variant="outline" size="sm"><Share2 className="mr-2 h-4 w-4"/> Share</Button>
                    <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4"/> Export</Button>
                </div>
               )}
            </CardHeader>
            <CardContent>
              {isLoading && (
                <div className="flex flex-col items-center justify-center h-96 text-muted-foreground">
                  <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                  <p className="text-lg">Our AI is crafting your adventure...</p>
                  <p>This may take a moment.</p>
                </div>
              )}
              {error && <div className="text-destructive p-4 bg-destructive/10 rounded-md">{error}</div>}
              {itinerary && (
                <div className="prose prose-sm md:prose-base max-w-none" dangerouslySetInnerHTML={{ __html: itinerary.replace(/\n/g, '<br />') }} />
              )}
              {!isLoading && !itinerary && !error && (
                <div className="flex flex-col items-center justify-center h-96 text-center text-muted-foreground border-2 border-dashed rounded-lg">
                    <Wand2 className="h-12 w-12 mb-4" />
                    <p className="text-lg font-medium">Your adventure starts here!</p>
                    <p>Fill out the form to generate your trip plan.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
