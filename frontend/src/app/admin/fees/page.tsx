'use client';

import CollectionPage from '@/components/CollectionPage';
import { adminNav } from '@/lib/navigation';

export default function AdminFeesPage() {
  return (
    <CollectionPage
      nav={adminNav}
      title="Fees"
      description="Track fee invoices, due dates and payment status."
      endpoint="/admin/fees"
      dataKey="fees"
      columns={[
        { label: 'Invoice', key: 'invoiceNumber' },
        { label: 'Student', key: 'student.studentId' },
        { label: 'Amount', key: 'amount', format: 'currency' },
        { label: 'Due date', key: 'dueDate', format: 'date' },
        { label: 'Status', key: 'status', format: 'status' },
      ]}
    />
  );
}
