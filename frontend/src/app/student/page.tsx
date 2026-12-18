'use client';

import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { api } from '@/lib/api';
import toast from 'react-hot-toast';
import {
  LayoutDashboard, BookOpen, Calendar, FileText, ClipboardList, Award,
  MapPin, DollarSign, MessageCircle, HelpCircle,
} from 'lucide-react';

const nav = [
  { href: '/student', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/student/courses', label: 'My Courses', icon: BookOpen },
  { href: '/student/schedule', label: 'Schedule', icon: Calendar },
  { href: '/student/materials', label: 'Materials', icon: FileText },
  { href: '/student/assignments', label: 'Assignments', icon: ClipboardList },
  { href: '/student/tests', label: 'Mock Tests', icon: Award },
  { href: '/student/attendance', label: 'Attendance', icon: MapPin },
  { href: '/student/fees', label: 'Fees', icon: DollarSign },
  { href: '/student/doubts', label: 'Doubts', icon: MessageCircle },
  { href: '/student/helpdesk', label: 'Help Desk', icon: HelpCircle },
];

export default function StudentDashboard() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    api.get('/student/dashboard').then((response) => setData(response.data)).catch(() => toast.error('Unable to load dashboard'));
  }, []);

  const stats = [
    { label: 'Active courses', value: data?.activeCourses ?? '—', icon: BookOpen, color: 'bg-indigo-50 text-indigo-600' },
    { label: "Today's classes", value: data?.upcomingClasses ?? '—', icon: Calendar, color: 'bg-violet-50 text-violet-600' },
    { label: 'Days present', value: data?.attendanceCount ?? '—', icon: MapPin, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Pending fees', value: data?.pendingFees ?? '—', icon: DollarSign, color: 'bg-amber-50 text-amber-600' },
  ];

  return (
    <DashboardShell nav={nav} title="Student Dashboard">
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-600 to-violet-700 p-6 text-white sm:p-8">
        <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-white/10 blur-2xl" />
        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-200">Your learning workspace</p>
          <h2 className="mt-3 text-3xl font-black">Welcome back! MARGUS</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-indigo-100">Stay on track with your courses, classes, assignments and test preparation.</p>
        </div>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card">
            <div className="flex items-center justify-between">
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}><Icon className="h-5 w-5" /></span>
              <span className="text-3xl font-black text-slate-950">{value}</span>
            </div>
            <p className="mt-4 text-sm font-semibold text-slate-500">{label}</p>
          </div>
        ))}
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_.65fr]">
        <div className="card">
          <h3 className="text-lg font-black">Continue learning</h3>
          <p className="mt-2 text-sm text-slate-500">Use the portal navigation to open your courses, schedule and study materials.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              ['Courses', '/student/courses', BookOpen],
              ['Schedule', '/student/schedule', Calendar],
              ['Materials', '/student/materials', FileText],
            ].map(([label, href, Icon]) => {
              const ItemIcon = Icon as typeof BookOpen;
              return <a key={label as string} href={href as string} className="rounded-2xl border border-slate-200 p-4 text-sm font-bold hover:border-indigo-200 hover:bg-indigo-50"><ItemIcon className="mb-3 h-5 w-5 text-indigo-600" />{label as string}</a>;
            })}
          </div>
        </div>
        <div className="card">
          <h3 className="text-lg font-black">Quick actions</h3>
          <div className="mt-5 space-y-2">
            <a href="/student/attendance" className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold hover:bg-indigo-50">Check attendance <MapPin className="h-4 w-4 text-indigo-600" /></a>
            <a href="/student/tests" className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold hover:bg-indigo-50">Open mock tests <Award className="h-4 w-4 text-indigo-600" /></a>
          </div>
        </div>
      </section>
    </DashboardShell>
  );
}
