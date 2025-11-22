'use server';

import { z } from 'zod';
import { generateItinerary } from '@/ai/flows/generate-itinerary';
import type { GenerateItineraryInput } from '@/ai/flows/generate-itinerary';
import { addEnquiry } from './firebase';
import { revalidatePath } from 'next/cache';

// Enquiry Form Action
const enquirySchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(1, { message: "Phone number is required." }),
  destination: z.string().min(2),
  dates: z.string().optional(),
  message: z.string().min(10),
});

export async function submitEnquiry(values: z.infer<typeof enquirySchema>) {
  const parsed = enquirySchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: 'Invalid data provided.' };
  }

  try {
    const enquiryData = {
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone || '', // Ensure phone is not undefined
        destination: parsed.data.destination,
        dates: parsed.data.dates || '', // Ensure dates is not undefined
        message: parsed.data.message,
        date: new Date().toISOString(),
        status: 'new' as const,
    };
    await addEnquiry(enquiryData);
    revalidatePath('/admin/enquiries');
    return { success: true };
  } catch (error) {
    console.error('Failed to submit enquiry:', error);
    return { success: false, error: 'Failed to save enquiry. Please try again later.' };
  }
}

// Itinerary Builder Action
const itinerarySchema = z.object({
  destination: z.string().min(2),
  startDate: z.string(),
  endDate: z.string(),
  interests: z.string().min(3),
  budget: z.enum(['low', 'medium', 'high']),
});

export async function generateItineraryAction(values: GenerateItineraryInput) {
    const parsed = itinerarySchema.safeParse(values);

    if (!parsed.success) {
        return { error: 'Invalid input provided. Please check your details and try again.' };
    }
    
    try {
        const { itinerary } = await generateItinerary(parsed.data);
        return { itinerary };
    } catch (error) {
        console.error('Error generating itinerary:', error);
        return { error: 'There was an issue generating your itinerary with AI. Please try again.' };
    }
}
