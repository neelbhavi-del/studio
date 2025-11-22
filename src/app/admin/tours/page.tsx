import TourSearchPage from '@/app/tours/page';
import { Suspense } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';

export default function AdminTourCatalogPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  return (
    <div>
        <div className="flex items-center justify-between mb-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Tour Catalog</h1>
                <p className="text-muted-foreground">Manage your tour listings</p>
            </div>
            <Button asChild>
                <Link href="/admin/tours/new">
                <PlusCircle className="mr-2 h-4 w-4" />
                Create New Tour
                </Link>
            </Button>
        </div>
        <Suspense fallback={<div>Loading tours...</div>}>
            <TourSearchPage searchParams={searchParams} />
        </Suspense>
    </div>
  );
}
