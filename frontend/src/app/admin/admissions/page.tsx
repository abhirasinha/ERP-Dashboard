'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import DashboardShell from '@/components/DashboardShell';
import { api } from '@/lib/api';
import { adminNav } from '@/lib/navigation';

export default function AdminAdmissionsPage() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ studentId: '', courseId: '', batchId: '', validUntil: '', totalFee: '' });

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      await api.post('/admin/admissions/approve', { ...form, totalFee: Number(form.totalFee) });
      toast.success('Admission approved');
      setForm({ studentId: '', courseId: '', batchId: '', validUntil: '', totalFee: '' });
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Unable to approve admission');
    } finally {
      setLoading(false);
    }
  };

  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <DashboardShell nav={adminNav} title="Admissions">
      <div className="grid gap-6 lg:grid-cols-[.7fr_1.3fr]">
        <section className="rounded-[2rem] bg-gradient-to-br from-indigo-600 to-violet-700 p-7 text-white">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-200">Admission approval</p>
          <h2 className="mt-3 text-3xl font-black">Create a student enrolment</h2>
          <p className="mt-4 text-sm leading-6 text-indigo-100">Use the MongoDB record IDs to approve an admission and assign the student to a course batch.</p>
        </section>
        <section className="card">
          <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
            <div><label className="label">Student ID</label><input required value={form.studentId} onChange={(event) => update('studentId', event.target.value)} className="input" placeholder="Student record ID" /></div>
            <div><label className="label">Course ID</label><input required value={form.courseId} onChange={(event) => update('courseId', event.target.value)} className="input" placeholder="Course record ID" /></div>
            <div><label className="label">Batch ID</label><input required value={form.batchId} onChange={(event) => update('batchId', event.target.value)} className="input" placeholder="Batch record ID" /></div>
            <div><label className="label">Valid until</label><input required type="date" value={form.validUntil} onChange={(event) => update('validUntil', event.target.value)} className="input" /></div>
            <div className="sm:col-span-2"><label className="label">Total fee</label><input required type="number" min="0" value={form.totalFee} onChange={(event) => update('totalFee', event.target.value)} className="input" placeholder="35000" /></div>
            <button disabled={loading} type="submit" className="btn-primary sm:col-span-2">{loading ? 'Approving…' : 'Approve admission'}</button>
          </form>
        </section>
      </div>
    </DashboardShell>
  );
}
