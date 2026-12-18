'use client';

import CollectionPage from '@/components/CollectionPage';
import { adminNav } from '@/lib/navigation';

export default function AdminSalariesPage() {
  return (
    <CollectionPage
      nav={adminNav}
      title="Salaries"
      description="Review monthly faculty salary records."
      endpoint="/admin/salaries"
      dataKey="salaries"
      columns={[
        { label: 'Faculty', key: 'teacher.user.name' },
        { label: 'Month', key: 'month' },
        { label: 'Year', key: 'year' },
        { label: 'Net salary', key: 'netSalary', format: 'currency' },
        { label: 'Status', key: 'status', format: 'status' },
      ]}
    />
  );
}
