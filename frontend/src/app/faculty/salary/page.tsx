'use client';

import CollectionPage from '@/components/CollectionPage';
import { facultyNav } from '@/lib/navigation';

export default function FacultySalaryPage() {
  return <CollectionPage nav={facultyNav} title="Salary" description="Your monthly salary records." endpoint="/faculty/salary" dataKey="salaries" columns={[
    { label: 'Month', key: 'month' },
    { label: 'Year', key: 'year' },
    { label: 'Basic', key: 'basicSalary', format: 'currency' },
    { label: 'Net salary', key: 'netSalary', format: 'currency' },
    { label: 'Status', key: 'status', format: 'status' },
  ]} />;
}
