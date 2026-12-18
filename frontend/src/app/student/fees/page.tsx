'use client';

import CollectionPage from '@/components/CollectionPage';
import { studentNav } from '@/lib/navigation';

export default function StudentFeesPage() {
  return <CollectionPage nav={studentNav} title="Fees" description="Your invoices, due dates and payment status." endpoint="/student/fees" dataKey="fees" columns={[
    { label: 'Invoice', key: 'invoiceNumber' },
    { label: 'Amount', key: 'amount', format: 'currency' },
    { label: 'Due date', key: 'dueDate', format: 'date' },
    { label: 'Status', key: 'status', format: 'status' },
  ]} />;
}
