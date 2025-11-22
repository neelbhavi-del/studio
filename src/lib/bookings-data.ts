
import 'server-only';
import type { Booking } from '@/types';

// Mock data for bookings - in a real app, this would be a database.
const bookings: Booking[] = [
    // Pre-filled with some data for demonstration
    {
        id: 'bk_1',
        customer: { name: 'Alice Johnson', email: 'alice@example.com' },
        tour: { id: '1', title: 'Eiffel Tower Summit & City Tour' },
        travelDate: new Date('2024-08-15').toISOString(),
        totalAmount: 240,
        bookingStatus: 'confirmed',
        paymentStatus: 'paid'
    },
    {
        id: 'bk_2',
        customer: { name: 'Bob Williams', email: 'bob@example.com' },
        tour: { id: '3', title: "Kyoto's Temples and Geishas of Gion" },
        travelDate: new Date('2024-09-20').toISOString(),
        totalAmount: 300,
        bookingStatus: 'pending',
        paymentStatus: 'unpaid'
    }
];

// In a real app, you would fetch this from a database.
export async function getBookings({
  search,
  status,
  page = 1,
  limit = 10
}: {
  search?: string;
  status?: string;
  page?: number;
  limit?: number;
}): Promise<Booking[]> {
  let filteredBookings = bookings;

  if (status && status !== 'all') {
    filteredBookings = filteredBookings.filter(b => b.bookingStatus === status);
  }

  if (search) {
    const lowercasedSearch = search.toLowerCase();
    filteredBookings = filteredBookings.filter(b =>
      b.customer.name.toLowerCase().includes(lowercasedSearch) ||
      b.tour.title.toLowerCase().includes(lowercasedSearch) ||
      b.id.toLowerCase().includes(lowercasedSearch)
    );
  }
  
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  // Return in reverse chronological order of creation
  return filteredBookings.slice().reverse().slice(startIndex, endIndex);
}

export async function addBooking(bookingData: Omit<Booking, 'id'>): Promise<Booking> {
    const newBooking: Booking = {
        id: `bk_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        ...bookingData
    };
    
    bookings.push(newBooking);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return newBooking;
}
