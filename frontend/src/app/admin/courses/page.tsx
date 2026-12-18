'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { api } from '@/lib/api';
import toast from 'react-hot-toast';
import { Users, LayoutDashboard, BookOpen, GraduationCap, ClipboardList, Calendar, DollarSign, FileText, BarChart3, Settings, Plus } from 'lucide-react';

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

export default function AdminCourses() {
  const [courses, setCourses] = useState<any[]>([]);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({
    name: '', category: 'SSC', code: '', description: '',
    durationMonths: 12, admissionFee: 0, monthlyFee: 0, totalFee: 0,
  });

  const load = () => api.get('/admin/courses').then((r) => setCourses(r.data.courses)).catch(() => toast.error('Failed'));
  useEffect(() => {
    load();
  }, []);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/admin/courses', form);
      toast.success('Course created');
      setShow(false);
      load();
    } catch (err: any) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  return (
    <DashboardShell nav={nav} title="Courses">
      <div className="flex justify-end mb-4">
        <button onClick={() => setShow(true)} className="btn-primary"><Plus className="w-4 h-4" /> New Course</button>
      </div>

      {show && (
        <div className="card mb-6">
          <form onSubmit={create} className="grid md:grid-cols-3 gap-4">
            <input required placeholder="Course Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" />
            <input required placeholder="Code" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className="input" />
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input">
              <option>SSC</option>
              <option>Defence</option>
              <option>Law Entrance</option>
              <option>Teaching and Research</option>
              <option>Other</option>
            </select>
            <input type="number" placeholder="Duration (months)" value={form.durationMonths} onChange={(e) => setForm({ ...form, durationMonths: +e.target.value })} className="input" />
            <input type="number" placeholder="Admission Fee" value={form.admissionFee} onChange={(e) => setForm({ ...form, admissionFee: +e.target.value })} className="input" />
            <input type="number" placeholder="Monthly Fee" value={form.monthlyFee} onChange={(e) => setForm({ ...form, monthlyFee: +e.target.value })} className="input" />
            <input type="number" placeholder="Total Fee" value={form.totalFee} onChange={(e) => setForm({ ...form, totalFee: +e.target.value })} className="input" />
            <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input md:col-span-2" />
            <div className="flex gap-2 md:col-span-3">
              <button type="submit" className="btn-primary">Create</button>
              <button type="button" onClick={() => setShow(false)} className="btn-secondary">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.map((c) => (
          <div key={c._id} className="card">
            <span className="badge badge-blue">{c.category}</span>
            <h3 className="font-bold text-lg mt-2">{c.name}</h3>
            <div className="text-sm text-gray-500 mt-1">Code: {c.code}</div>
            <p className="text-sm text-gray-600 mt-2 line-clamp-2">{c.description}</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
              <div><span className="text-gray-500">Duration:</span> {c.durationMonths}m</div>
              <div><span className="text-gray-500">Total:</span> ₹{c.totalFee}</div>
            </div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}