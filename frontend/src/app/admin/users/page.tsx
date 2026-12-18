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

export default function AdminUsers() {
  const [users, setUsers] = useState<any[]>([]);
  const [role, setRole] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student', phone: '' });

  const load = () => {
    api.get('/admin/users', { params: { role: role || undefined } })
      .then((r) => setUsers(r.data.users))
      .catch(() => toast.error('Failed to load'));
  };

  useEffect(load, [role]);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/admin/users', form);
      toast.success('User created');
      setShowForm(false);
      setForm({ name: '', email: '', password: '', role: 'student', phone: '' });
      load();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const toggle = async (id: string) => {
    try {
      await api.patch(`/admin/users/${id}/toggle`);
      load();
    } catch { toast.error('Failed'); }
  };

  return (
    <DashboardShell nav={nav} title="Users Management">
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-2">
          {['', 'admin', 'faculty', 'student'].map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
                role === r ? 'bg-indigo-600 text-white' : 'bg-white border'
              }`}
            >
              {r || 'All'}
            </button>
          ))}
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          <Plus className="w-4 h-4" /> New User
        </button>
      </div>

      {showForm && (
        <div className="card mb-6">
          <form onSubmit={create} className="grid md:grid-cols-3 gap-4">
            <input required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" />
            <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" />
            <input required type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input" />
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="input">
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
              <option value="admin">Admin</option>
            </select>
            <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input" />
            <div className="flex gap-2">
              <button type="submit" className="btn-primary">Create</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-gray-600 border-b">
            <tr>
              <th className="py-2">Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-b last:border-0">
                <td className="py-3 font-medium">{u.name}</td>
                <td>{u.email}</td>
                <td><span className="badge badge-blue capitalize">{u.role}</span></td>
                <td>{u.phone || '—'}</td>
                <td>
                  <span className={u.status === 'active' ? 'badge badge-green' : 'badge badge-red'}>
                    {u.status}
                  </span>
                </td>
                <td>
                  <button onClick={() => toggle(u._id)} className="text-indigo-600 hover:underline text-xs">
                    {u.status === 'active' ? 'Suspend' : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}