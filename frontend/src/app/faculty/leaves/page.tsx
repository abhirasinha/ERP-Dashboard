'use client';

import CollectionPage from '@/components/CollectionPage';
import { facultyNav } from '@/lib/navigation';

export default function FacultyLeavesPage() {
  return <CollectionPage nav={facultyNav} title="Leaves" description="Your submitted leave requests." endpoint="/faculty/leaves" dataKey="leaves" columns={[
    { label: 'From', key: 'fromDate', format: 'date' },
    { label: 'To', key: 'toDate', format: 'date' },
    { label: 'Reason', key: 'reason' },
    { label: 'Status', key: 'status', format: 'status' },
  ]} />;
}
