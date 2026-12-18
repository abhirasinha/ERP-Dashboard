'use client';

import CollectionPage from '@/components/CollectionPage';
import { studentNav } from '@/lib/navigation';

export default function StudentSchedulePage() {
  return <CollectionPage nav={studentNav} title="Schedule" description="Your upcoming class schedule." endpoint="/student/schedule" dataKey="schedules" columns={[
    { label: 'Class', key: 'title' },
    { label: 'Batch', key: 'batch.name' },
    { label: 'Subject', key: 'subject.name' },
    { label: 'Date', key: 'date', format: 'date' },
    { label: 'Start', key: 'startTime' },
    { label: 'Status', key: 'status', format: 'status' },
  ]} />;
}
