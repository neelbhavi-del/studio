import { Suspense } from 'react';
import Link from 'next/link';
import { getBookings } from '@/lib/bookings-data';
import { BookingsTable } from '@/components/admin/BookingsTable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlusCircle, Search } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default async function BookingsPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const search = typeof searchParams?.search === 'string' ? searchParams.search : undefined;
  const status = typeof searchParams?.status === 'string' ? searchParams.status : 'all';
  const page = typeof searchParams?.page === 'string' ? Number(searchParams.page) : 1;

  const bookings = await getBookings({ search, status, page });

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Bookings</h1>
          <p className="text-muted-foreground">Track and manage all tour reservations</p>
        </div>
        <Button asChild>
          <Link href="/admin/bookings/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Booking
          </Link>
        </Button>
      </div>
      
      <div className="flex items-center justify-between gap-4 mt-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by customer, tour, or reference..."
            className="pl-10"
            // Note: In a real app, this would be a controlled component or use a form library
            defaultValue={search} 
          />
        </div>
        <Tabs defaultValue={status} className="w-auto">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="confirmed">Confirmed</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="mt-6">
        <Suspense fallback={<BookingsTableSkeleton />}>
          <BookingsTable data={bookings} />
        </Suspense>
      </div>
    </>
  );
}

function BookingsTableSkeleton() {
  return (
    <div className="rounded-md border">
        <div className="w-full overflow-auto">
            <table className="w-full caption-bottom text-sm">
                <thead className="[&_tr]:border-b">
                    <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Customer</th>
                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Tour</th>
                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Travel Date</th>
                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Total Amount</th>
                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Booking Status</th>
                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Payment Status</th>
                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Actions</th>
                    </tr>
                </thead>
                <tbody className="[&_tr:last-child]:border-0">
                    {Array.from({ length: 5 }).map((_, i) => (
                         <tr key={i} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                            <td className="p-4 align-middle"><Skeleton className="h-5 w-24" /></td>
                            <td className="p-4 align-middle"><Skeleton className="h-5 w-32" /></td>
                            <td className="p-4 align-middle"><Skeleton className="h-5 w-20" /></td>
                            <td className="p-4 align-middle"><Skeleton className="h-5 w-16" /></td>
                            <td className="p-4 align-middle"><Skeleton className="h-6 w-24 rounded-full" /></td>
                            <td className="p-4 align-middle"><Skeleton className="h-6 w-20 rounded-full" /></td>
                            <td className="p-4 align-middle"><Skeleton className="h-8 w-8" /></td>
                         </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  )
}
