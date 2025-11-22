'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { createTourAction } from '@/lib/actions';
import { placeholderImages } from '@/lib/placeholder-images';

const tourSchema = z.object({
  title: z.string().min(5, { message: 'Title must be at least 5 characters.' }),
  category: z.string().min(1, { message: 'Please select a category.' }),
  price: z.coerce.number().min(0, { message: 'Price cannot be negative.' }),
  rating: z.coerce.number().min(0).max(5),
  reviews: z.coerce.number().int().min(0),
  duration: z.coerce.number().int().min(1, { message: 'Duration must be at least 1 hour.' }),
  groupSize: z.coerce.number().int().min(1, { message: 'Group size must be at least 1.' }),
  languages: z.string().min(1, { message: 'Please add at least one language.' }),
  image: z.string().min(1, { message: 'Please select an image.' }),
  description: z.string().min(20, { message: 'Description must be at least 20 characters.' }),
  highlights: z.string().min(10, { message: 'Highlights must be at least 10 characters.' }),
  inclusions: z.string().min(10, { message: 'Inclusions must be at least 10 characters.' }),
  meetingPoint: z.string().min(5, { message: 'Meeting point is required.' }),
});

const mockCategories = ['City Tour', 'Adventure', 'Cultural', 'Food', 'Nature'];

export function CreateTourForm() {
  const router = useRouter();
  const { toast } = useToast();
  const form = useForm<z.infer<typeof tourSchema>>({
    resolver: zodResolver(tourSchema),
    defaultValues: {
      title: '',
      category: '',
      price: 0,
      rating: 4.5,
      reviews: 0,
      duration: 3,
      groupSize: 15,
      languages: 'English',
      image: '',
      description: '',
      highlights: '',
      inclusions: '',
      meetingPoint: '',
    },
  });

  async function onSubmit(values: z.infer<typeof tourSchema>) {
    const result = await createTourAction(values);

    if (result.success) {
      toast({
        title: 'Tour Created!',
        description: 'The new tour has been added successfully and is now live.',
      });
      router.push('/admin/tours');
    } else {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: result.error || 'There was a problem creating the tour.',
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tour Title</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Eiffel Tower Summit & City Tour" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="grid md:grid-cols-2 gap-8">
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category..." />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {mockCategories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="image"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Image</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a tour image..." />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {placeholderImages.filter(p => p.id.startsWith('tour-')).map(img => (
                      <SelectItem key={img.id} value={img.id}>{img.description}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid md:grid-cols-4 gap-8">
           <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Price ($)</FormLabel>
                <FormControl><Input type="number" step="0.01" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="duration"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Duration (hours)</FormLabel>
                <FormControl><Input type="number" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="groupSize"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Max Group Size</FormLabel>
                <FormControl><Input type="number" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="languages"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Languages</FormLabel>
                <FormControl><Input placeholder="English, Spanish" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Provide a detailed description of the tour..." rows={5} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="highlights"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Highlights</FormLabel>
              <FormControl>
                <Textarea placeholder="List the key highlights, separated by new lines..." rows={4} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="inclusions"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Inclusions</FormLabel>
              <FormControl>
                <Textarea placeholder="List what's included, separated by new lines..." rows={4} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="meetingPoint"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Meeting Point</FormLabel>
              <FormControl>
                <Input placeholder="e.g., At the base of the Eiffel Tower" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
            <Button type="submit" disabled={form.formState.isSubmitting} className="bg-accent text-accent-foreground hover:bg-accent/90">
              {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Tour
            </Button>
        </div>
      </form>
    </Form>
  );
}
