import { getEnquiries } from '@/lib/firebase';
import { EnquiriesTable } from '@/components/admin/EnquiriesTable';

export default async function EnquiriesPage() {
  // In a real app, you'd implement proper error handling and loading states
  const enquiries = await getEnquiries();

  return (
    <div className="container mx-auto py-10">
      <EnquiriesTable data={enquiries} />
    </div>
  );
}
