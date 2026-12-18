'use client';

import CollectionPage from '@/components/CollectionPage';
import { facultyNav } from '@/lib/navigation';

export default function FacultyClassesPage() {
  return <CollectionPage nav={facultyNav} title="Classes" description="Your upcoming 15-day class plan." endpoint="/faculty/schedule?range=15days" dataKey="classes" columns={[
    { label: 'Class', key: 'title' },
    { label: 'Batch', key: 'batch.name' },
    { label: 'Subject', key: 'subject.name' },
    { label: 'Date', key: 'date', format: 'date' },
    { label: 'Time', key: 'startTime' },
    { label: 'Status', key: 'status', format: 'status' },
  ]} />;
}
