'use client';

import CollectionPage from '@/components/CollectionPage';
import { adminNav } from '@/lib/navigation';

export default function AdminLeavesPage() {
  return (
    <CollectionPage
      nav={adminNav}
      title="Leave Requests"
      description="Review faculty leave requests and approval status."
      endpoint="/admin/leaves"
      dataKey="leaves"
      columns={[
        { label: 'Faculty', key: 'teacher.user.name' },
        { label: 'From', key: 'fromDate', format: 'date' },
        { label: 'To', key: 'toDate', format: 'date' },
        { label: 'Reason', key: 'reason' },
        { label: 'Status', key: 'status', format: 'status' },
      ]}
    />
  );
}
