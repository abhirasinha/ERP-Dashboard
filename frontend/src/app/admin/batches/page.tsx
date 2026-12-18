'use client';

import CollectionPage from '@/components/CollectionPage';
import { adminNav } from '@/lib/navigation';

export default function AdminBatchesPage() {
  return (
    <CollectionPage
      nav={adminNav}
      title="Batches"
      description="Review active course batches, schedules and student capacity."
      endpoint="/admin/batches"
      dataKey="batches"
      columns={[
        { label: 'Batch', key: 'name' },
        { label: 'Course', key: 'course.name' },
        { label: 'Timing', key: 'timing' },
        { label: 'Start date', key: 'startDate', format: 'date' },
        { label: 'Status', key: 'status', format: 'status' },
      ]}
    />
  );
}
