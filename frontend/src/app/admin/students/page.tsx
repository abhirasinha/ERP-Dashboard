'use client';

import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { api } from '@/lib/api';
import toast from 'react-hot-toast';
import { BarChart3, BookOpen, Calendar, ClipboardList, DollarSign, FileText, GraduationCap, LayoutDashboard, Settings, Users } from 'lucide-react';

const nav = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/students', label: 'Students', icon: GraduationCap },
  { href: '/admin/courses', label: 'Courses', icon: BookOpen },
  { href: '/admin/admissions', label: 'Admissions', icon: ClipboardList },
  { href: '/admin/attendance', label: 'Attendance', icon: Calendar },
  { href: '/admin/fees', label: 'Fees', icon: DollarSign },
  { href: '/admin/leaves', label: 'Leaves', icon: FileText },
  { href: '/admin/salaries', label: 'Salaries', icon: BarChart3 },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminStudentsPage() {
  const [students, setStudents] = useState<any[]>([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    api.get('/admin/users', { params: { role: 'student', q: query || undefined } })
      .then((response) => setStudents(response.data.users))
      .catch(() => toast.error('Unable to load students'));
  }, [query]);

  return (
    <DashboardShell nav={nav} title="Students">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-slate-500">Manage student accounts and access status.</p>
          <p className="mt-1 text-xs text-slate-400">{students.length} student accounts found</p>
        </div>
        <input value={query} onChange={(event) => setQuery(event.target.value)} className="input sm:w-72" placeholder="Search student…" />
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Student</th><th>Email</th><th>Phone</th><th>Status</th></tr></thead>
          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td><div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">{student.name.charAt(0)}</span><span className="font-semibold text-slate-900">{student.name}</span></div></td>
                <td>{student.email}</td>
                <td>{student.phone || '—'}</td>
                <td><span className={student.status === 'active' ? 'badge-green' : 'badge-red'}>{student.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
