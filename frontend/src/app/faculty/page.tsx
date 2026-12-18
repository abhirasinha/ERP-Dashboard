'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { api } from '@/lib/api';
import {
  LayoutDashboard, Users, Calendar, ClipboardList, FileText,
  MessageCircle, Clock, DollarSign,
} from 'lucide-react';
import toast from 'react-hot-toast';

const nav = [
  { href: '/faculty', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/faculty/batches', label: 'My Batches', icon: Users },
  { href: '/faculty/classes', label: 'Classes', icon: Calendar },
  { href: '/faculty/assignments', label: 'Assignments', icon: ClipboardList },
  { href: '/faculty/doubts', label: 'Doubts', icon: MessageCircle },
  { href: '/faculty/leaves', label: 'Leaves', icon: Clock },
  { href: '/faculty/salary', label: 'Salary', icon: DollarSign },
];

export default function FacultyDashboard() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    api.get('/faculty/dashboard').then((r) => setData(r.data)).catch(() => toast.error('Failed'));
  }, []);

  const stats = [
    { label: 'Assigned Batches', value: data?.batches ?? '—' },
    { label: "Today's Classes", value: data?.todayClasses ?? '—' },
    { label: 'Assignments', value: data?.pendingAssignments ?? '—' },
    { label: 'Pending Doubts', value: data?.pendingDoubts ?? '—' },
  ];

  return (
    <DashboardShell nav={nav} title="Faculty Dashboard">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="card">
            <div className="text-sm text-gray-500">{s.label}</div>
            <div className="text-3xl font-bold mt-2">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="font-semibold text-lg mb-3">Welcome back! MARGUS Faculty</h3>
        <p className="text-sm text-gray-600">
          Manage your classes, assignments, doubts and leaves from the sidebar.
        </p>
      </div>
    </DashboardShell>
  );
}