'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import DashboardShell from '@/components/DashboardShell';
import { api } from '@/lib/api';
import { formatDate, formatTime } from '@/lib/utils/helpers';
import { facultyNav } from '@/lib/navigation';

const getToday = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

export default function FacultyAttendancePage() {
  const [date, setDate] = useState(getToday);
  const [period, setPeriod] = useState('daily');
  const [records, setRecords] = useState<any[]>([]);
  const [summary, setSummary] = useState({ total: 0, present: 0, checkedOut: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get('/faculty/attendance', { params: { date, period } })
      .then((response) => {
        setRecords(response.data.records);
        setSummary(response.data.summary);
      })
      .catch((error) => {
        toast.error(error.response?.data?.message || 'Unable to load student attendance');
      })
      .finally(() => setLoading(false));
  }, [date, period]);

  return (
    <DashboardShell nav={facultyNav} title="Student Attendance">
      <div className="mb-6">
        <h2 className="text-xl font-black text-slate-950">Assigned student attendance</h2>
        <p className="mt-1 text-sm text-slate-500">You can view check-in and check-out records only for students in your assigned batches.</p>
      </div>

      <section className="card mb-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold text-slate-700">
            Report period
            <select className="input mt-1" value={period} onChange={(event) => setPeriod(event.target.value)}>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </label>
          <label className="text-sm font-semibold text-slate-700">
            Date
            <input className="input mt-1" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
          </label>
        </div>
      </section>

      <section className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="card"><p className="text-sm text-slate-500">Records</p><p className="mt-2 text-3xl font-black">{summary.total}</p></div>
        <div className="card"><p className="text-sm text-slate-500">Present</p><p className="mt-2 text-3xl font-black text-emerald-700">{summary.present}</p></div>
        <div className="card"><p className="text-sm text-slate-500">Checked out</p><p className="mt-2 text-3xl font-black text-indigo-700">{summary.checkedOut}</p></div>
      </section>

      <section className="table-wrap">
        <table className="data-table">
          <thead>
            <tr><th>Student</th><th>Email</th><th>Date</th><th>Check-in</th><th>Check-out</th><th>Duration</th><th>Status</th></tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} className="py-8 text-center text-slate-500">Loading attendance…</td></tr>
            ) : records.length === 0 ? (
              <tr><td colSpan={7} className="py-8 text-center text-slate-500">No attendance records for your assigned students in this period.</td></tr>
            ) : records.map((record) => (
              <tr key={record._id}>
                <td className="font-semibold">{record.user?.name || 'Unknown student'}</td>
                <td>{record.user?.email || '—'}</td>
                <td>{formatDate(record.date)}</td>
                <td>{formatTime(record.checkIn?.time)}</td>
                <td>{formatTime(record.checkOut?.time)}</td>
                <td>{record.durationMinutes == null ? '—' : `${record.durationMinutes} min`}</td>
                <td><span className={record.status === 'present' ? 'badge-green' : 'badge-red'}>{record.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </DashboardShell>
  );
}
