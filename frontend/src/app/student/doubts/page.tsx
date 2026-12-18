'use client';

import CollectionPage from '@/components/CollectionPage';
import { studentNav } from '@/lib/navigation';

export default function StudentDoubtsPage() {
  return <CollectionPage nav={studentNav} title="My Doubts" description="Questions you have asked and their current status." endpoint="/student/doubts" dataKey="doubts" columns={[
    { label: 'Question', key: 'question' },
    { label: 'Course', key: 'course.name' },
    { label: 'Subject', key: 'subject.name' },
    { label: 'Status', key: 'status', format: 'status' },
    { label: 'Created', key: 'createdAt', format: 'date' },
  ]} />;
}
