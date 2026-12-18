'use client';

import CollectionPage from '@/components/CollectionPage';
import { studentNav } from '@/lib/navigation';

export default function StudentCoursesPage() {
  return <CollectionPage nav={studentNav} title="My Courses" description="Courses and batches currently enrolled for your account." endpoint="/student/courses" dataKey="enrolments" columns={[
    { label: 'Course', key: 'course.name' },
    { label: 'Batch', key: 'batch.name' },
    { label: 'Enrolment', key: 'status', format: 'status' },
    { label: 'Fee status', key: 'feeStatus', format: 'status' },
  ]} />;
}
