'use client';

import CollectionPage from '@/components/CollectionPage';
import { studentNav } from '@/lib/navigation';

export default function StudentMaterialsPage() {
  return <CollectionPage nav={studentNav} title="Study Materials" description="Published notes and resources for your enrolled courses." endpoint="/student/materials" dataKey="materials" columns={[
    { label: 'Material', key: 'title' },
    { label: 'Course', key: 'course.name' },
    { label: 'Subject', key: 'subject.name' },
    { label: 'File', key: 'fileName' },
    { label: 'Published', key: 'publishAt', format: 'date' },
  ]} />;
}
