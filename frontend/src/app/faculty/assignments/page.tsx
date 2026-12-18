'use client';

import CollectionPage from '@/components/CollectionPage';
import { facultyNav } from '@/lib/navigation';

export default function FacultyAssignmentsPage() {
  return <CollectionPage nav={facultyNav} title="Assignments" description="Assignments published to your batches." endpoint="/faculty/assignments" dataKey="assignments" columns={[
    { label: 'Assignment', key: 'title' },
    { label: 'Batch', key: 'batch.name' },
    { label: 'Subject', key: 'subject.name' },
    { label: 'Deadline', key: 'deadline', format: 'date' },
    { label: 'Marks', key: 'totalMarks' },
    { label: 'Status', key: 'status', format: 'status' },
  ]} />;
}
