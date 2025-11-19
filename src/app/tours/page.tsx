import { Suspense } from 'react';
import { getTours } from '@/lib/data';
import TourCard from '@/components/tours/TourCard';
import TourFilters from '@/components/tours/TourFilters';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { Skeleton } from '@/components/ui/skeleton';

export default async function TourSearchPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const search = typeof searchParams?.search === 'string' ? searchParams.search : undefined;
  const page = typeof searchParams?.page === 'string' ? Number(searchParams.page) : 1;

  // In a real app, filters would be passed to getTours
  const tours = await getTours({ search, page, limit: 12 });
  const hasMore = tours.length === 12;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold font-headline text-primary">Explore Our Tours</h1>
        <p className="mt-2 text-lg text-muted-foreground">Find the perfect adventure tailored to your interests.</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <Suspense fallback={<FilterSkeleton />}>
            <TourFilters />
          </Suspense>
        </aside>
        
        <main className="lg:col-span-3">
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            <Suspense fallback={<TourGridSkeleton />}>
              {tours.length > 0 ? (
                tours.map(tour => <TourCard key={tour.id} tour={tour} />)
              ) : (
                <div className="col-span-full text-center py-20">
                  <h2 className="text-2xl font-semibold">No Tours Found</h2>
                  <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
                </div>
              )}
            </Suspense>
          </div>
          
          <div className="mt-12">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href={page > 1 ? `/tours?page=${page - 1}` : '#'} aria-disabled={page <= 1} />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href={`/tours?page=${page}`} isActive>
                    {page}
                  </PaginationLink>
                </PaginationItem>
                {hasMore &&
                  <PaginationItem>
                    <PaginationLink href={`/tours?page=${page + 1}`}>
                      {page + 1}
                    </PaginationLink>
                  </PaginationItem>
                }
                <PaginationItem>
                  <PaginationNext href={hasMore ? `/tours?page=${page + 1}` : '#'} aria-disabled={!hasMore} />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </main>
      </div>
    </div>
  );
}


function FilterSkeleton() {
  return (
    <div className="p-4 bg-card rounded-lg shadow-sm space-y-6">
      <Skeleton className="h-8 w-2/3" />
      <div className="space-y-3">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-4/5" />
      </div>
      <Skeleton className="h-8 w-2/3" />
      <div className="space-y-3">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-4/5" />
      </div>
    </div>
  )
}

function TourGridSkeleton() {
  return (
    <>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="rounded-lg border bg-card text-card-foreground shadow-sm">
          <Skeleton className="h-48 w-full rounded-t-lg" />
          <div className="p-4 space-y-3">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-1/4" />
          </div>
        </div>
      ))}
    </>
  )
}
