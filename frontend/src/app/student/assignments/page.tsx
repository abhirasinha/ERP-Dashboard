'use client';

import CollectionPage from '@/components/CollectionPage';
import { studentNav } from '@/lib/navigation';

export default function StudentAssignmentsPage() {
  return <CollectionPage nav={studentNav} title="Assignments" description="Assignments for your enrolled batches." endpoint="/student/assignments" dataKey="assignments" columns={[
    { label: 'Assignment', key: 'title' },
    { label: 'Subject', key: 'subject.name' },
    { label: 'Topic', key: 'topic' },
    { label: 'Deadline', key: 'deadline', format: 'date' },
    { label: 'Marks', key: 'totalMarks' },
    { label: 'Status', key: 'status', format: 'status' },
  ]} />;
}
