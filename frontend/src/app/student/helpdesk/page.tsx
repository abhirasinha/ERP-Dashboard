'use client';

import CollectionPage from '@/components/CollectionPage';
import { studentNav } from '@/lib/navigation';

export default function StudentHelpdeskPage() {
  return <CollectionPage nav={studentNav} title="Help Desk" description="Your support tickets and resolution status." endpoint="/student/tickets" dataKey="tickets" columns={[
    { label: 'Ticket', key: 'ticketNumber' },
    { label: 'Subject', key: 'subject' },
    { label: 'Priority', key: 'priority' },
    { label: 'Status', key: 'status', format: 'status' },
    { label: 'Created', key: 'createdAt', format: 'date' },
  ]} />;
}
