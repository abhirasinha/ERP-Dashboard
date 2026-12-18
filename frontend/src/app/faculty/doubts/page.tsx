'use client';

import CollectionPage from '@/components/CollectionPage';
import { facultyNav } from '@/lib/navigation';

export default function FacultyDoubtsPage() {
  return <CollectionPage nav={facultyNav} title="Doubts" description="Student questions requiring a response." endpoint="/faculty/doubts" dataKey="doubts" columns={[
    { label: 'Question', key: 'question' },
    { label: 'Course', key: 'course.name' },
    { label: 'Batch', key: 'batch.name' },
    { label: 'Status', key: 'status', format: 'status' },
    { label: 'Created', key: 'createdAt', format: 'date' },
  ]} />;
}
