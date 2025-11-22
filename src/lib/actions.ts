
'use server';

import { z } from 'zod';
import { generateItinerary } from '@/ai/flows/generate-itinerary';
import type { GenerateItineraryInput } from '@/ai/flows/generate-itinerary';
import { addEnquiry } from './firebase';
import { addBooking } from './bookings-data';
import { revalidatePath } from 'next/cache';
import type { Booking, Tour } from '@/types';
import { addTour } from './data';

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
    await addEnquiry({
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        destination: parsed.data.destination,
        dates: parsed.data.dates || '',
        message: parsed.data.message,
        date: new Date().toISOString(),
        status: 'new',
    });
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

// Booking Form Action
const bookingSchema = z.object({
  tourId: z.string().min(1),
  customerId: z.string().min(1),
  travelDate: z.date(),
  participants: z.coerce.number().int().min(1),
  totalAmount: z.coerce.number().min(0),
  paidAmount: z.coerce.number().min(0),
  bookingStatus: z.enum(['pending', 'confirmed', 'completed', 'cancelled']),
  paymentStatus: z.enum(['unpaid', 'paid', 'refunded']),
  specialRequests: z.string().optional(),
});

// Mock data, in a real app this would come from your database
const mockTours = [
  { id: '1', title: 'Eiffel Tower Summit & City Tour' },
  { id: '2', title: 'Ancient Rome: Colosseum, Roman Forum & Palatine Hill' },
  { id: '3', title: "Kyoto's Temples and Geishas of Gion" },
];

const mockCustomers = [
  { id: 'cust1', name: 'John Doe', email: 'john.doe@example.com' },
  { id: 'cust2', name: 'Jane Smith', email: 'jane.smith@example.com' },
  { id: 'cust3', name: 'Peter Jones', email: 'peter.jones@example.com' },
];

export async function createBookingAction(values: z.infer<typeof bookingSchema>) {
  const parsed = bookingSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: 'Invalid data provided.' };
  }

  const tour = mockTours.find(t => t.id === parsed.data.tourId);
  const customer = mockCustomers.find(c => c.id === parsed.data.customerId);

  if (!tour || !customer) {
    return { success: false, error: 'Invalid tour or customer.' };
  }

  try {
    const newBooking: Omit<Booking, 'id'> = {
      customer: {
        name: customer.name,
        email: customer.email
      },
      tour: {
        id: tour.id,
        title: tour.title,
      },
      travelDate: parsed.data.travelDate.toISOString(),
      totalAmount: parsed.data.totalAmount,
      bookingStatus: parsed.data.bookingStatus,
      paymentStatus: parsed.data.paymentStatus,
    };
    await addBooking(newBooking);
    revalidatePath('/admin/bookings');
    return { success: true };
  } catch (error) {
    console.error('Failed to create booking:', error);
    return { success: false, error: 'Failed to save booking. Please try again later.' };
  }
}

// Tour Form Action
const tourSchema = z.object({
  title: z.string().min(5),
  category: z.string().min(1),
  price: z.coerce.number().min(0),
  rating: z.coerce.number().min(0).max(5),
  reviews: z.coerce.number().int().min(0),
  duration: z.coerce.number().int().min(1),
  groupSize: z.coerce.number().int().min(1),
  languages: z.string(),
  image: z.string().min(1),
  description: z.string().min(20),
  highlights: z.string(),
  inclusions: z.string(),
  meetingPoint: z.string().min(5),
});


export async function createTourAction(values: z.infer<typeof tourSchema>) {
  const parsed = tourSchema.safeParse(values);
  if (!parsed.success) {
    console.error('Validation failed', parsed.error.flatten().fieldErrors);
    return { success: false, error: 'Invalid data provided.' };
  }

  try {
    const newTourData: Omit<Tour, 'id'> = {
      ...parsed.data,
      languages: parsed.data.languages.split(',').map(s => s.trim()),
      details: {
        highlights: parsed.data.highlights.split('\n').map(s => s.trim()).filter(s => s),
        inclusions: parsed.data.inclusions.split('\n').map(s => s.trim()).filter(s => s),
        meetingPoint: parsed.data.meetingPoint,
      }
    };
    
    await addTour(newTourData);

    revalidatePath('/admin/tours');
    revalidatePath('/tours');
    revalidatePath('/');
    
    return { success: true };
  } catch (error) {
    console.error('Failed to create tour:', error);
    return { success: false, error: 'Failed to save tour. Please try again later.' };
  }
}
