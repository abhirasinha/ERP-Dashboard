'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { api } from '@/lib/api';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  GraduationCap,
  Calendar,
  DollarSign,
  FileText,
  Settings,
  ClipboardList,
  BarChart3,
} from 'lucide-react';
import toast from 'react-hot-toast';

const nav = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/courses', label: 'Courses', icon: BookOpen },
  { href: '/admin/batches', label: 'Batches', icon: GraduationCap },
  { href: '/admin/admissions', label: 'Admissions', icon: ClipboardList },
  { href: '/admin/attendance', label: 'Attendance', icon: Calendar },
  { href: '/admin/fees', label: 'Fees', icon: DollarSign },
  { href: '/admin/leaves', label: 'Leaves', icon: FileText },
  { href: '/admin/salaries', label: 'Salaries', icon: BarChart3 },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    api.get('/admin/dashboard').then((r) => setData(r.data)).catch(() => toast.error('Failed to load'));
  }, []);

  const stats = [
    { label: 'Total Students', value: data?.totalStudents ?? '—', color: 'bg-blue-50 text-blue-700' },
    { label: 'Total Faculty', value: data?.totalFaculty ?? '—', color: 'bg-purple-50 text-purple-700' },
    { label: 'Active Courses', value: data?.totalCourses ?? '—', color: 'bg-green-50 text-green-700' },
    { label: 'Active Batches', value: data?.totalBatches ?? '—', color: 'bg-amber-50 text-amber-700' },
    { label: 'Total Collection', value: data ? `₹${data.totalCollection}` : '—', color: 'bg-emerald-50 text-emerald-700' },
    { label: 'Pending Fees', value: data?.pendingFees ?? '—', color: 'bg-red-50 text-red-700' },
    { label: "Today's Attendance", value: data?.todayAttendance ?? '—', color: 'bg-indigo-50 text-indigo-700' },
  ];

  return (
    <DashboardShell nav={nav} title="Admin Dashboard">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="card">
            <div className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${s.color}`}>
              {s.label}
            </div>
            <div className="text-3xl font-bold mt-3">{s.value}</div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}