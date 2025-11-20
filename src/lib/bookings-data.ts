import 'server-only';
import type { Booking } from '@/types';

// Mock data for bookings
const bookings: Booking[] = [];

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

  return filteredBookings.slice(startIndex, endIndex);
}
