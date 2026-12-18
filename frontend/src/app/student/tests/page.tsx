'use client';

import CollectionPage from '@/components/CollectionPage';
import { studentNav } from '@/lib/navigation';

export default function StudentTestsPage() {
  return <CollectionPage nav={studentNav} title="Mock Tests" description="Published tests for your enrolled courses." endpoint="/student/tests" dataKey="tests" columns={[
    { label: 'Test', key: 'title' },
    { label: 'Duration', key: 'durationMinutes' },
    { label: 'Total marks', key: 'totalMarks' },
    { label: 'Available from', key: 'availableFrom', format: 'date' },
    { label: 'Published', key: 'published', format: 'status' },
  ]} />;
}
