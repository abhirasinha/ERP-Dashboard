'use client';

import CollectionPage from '@/components/CollectionPage';
import { facultyNav } from '@/lib/navigation';

export default function FacultyBatchesPage() {
  return <CollectionPage nav={facultyNav} title="My Batches" description="Batches currently assigned to you." endpoint="/faculty/batches" dataKey="batches" columns={[
    { label: 'Batch', key: 'name' },
    { label: 'Course', key: 'course.name' },
    { label: 'Timing', key: 'timing' },
    { label: 'Start date', key: 'startDate', format: 'date' },
    { label: 'Status', key: 'status', format: 'status' },
  ]} />;
}
