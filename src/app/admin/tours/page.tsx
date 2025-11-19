import TourSearchPage from '@/app/tours/page';
import { Suspense } from 'react';

export default function AdminTourCatalogPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  return (
    <div>
        <Suspense fallback={<div>Loading tours...</div>}>
            <TourSearchPage searchParams={searchParams} />
        </Suspense>
    </div>
  );
}
