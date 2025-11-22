import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CreateTourForm } from '@/components/admin/CreateTourForm';

export default function NewTourPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Button asChild variant="outline" size="icon">
          <Link href="/admin/tours">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back to Tours</span>
          </Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">Create New Tour</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Tour Details</CardTitle>
          <CardDescription>Fill out the form below to add a new tour to your catalog.</CardDescription>
        </CardHeader>
        <CardContent>
          <CreateTourForm />
        </CardContent>
      </Card>
    </div>
  );
}
