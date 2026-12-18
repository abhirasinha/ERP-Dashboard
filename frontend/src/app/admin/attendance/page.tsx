'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import DashboardShell from '@/components/DashboardShell';
import { api } from '@/lib/api';
import { formatDate, formatTime } from '@/lib/utils/helpers';
import { adminNav } from '@/lib/navigation';

type AttendanceFilters = {
  student: string;
  faculty: string;
  batch: string;
  course: string;
  date: string;
  period: string;
};

const getToday = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

const initialFilters: AttendanceFilters = {
  student: '',
  faculty: '',
  batch: '',
  course: '',
  date: getToday(),
  period: 'daily',
};

export default function AdminAttendancePage() {
  const [filters, setFilters] = useState(initialFilters);
  const [records, setRecords] = useState<any[]>([]);
  const [summary, setSummary] = useState({ total: 0, present: 0, checkedOut: 0 });
  const [students, setStudents] = useState<any[]>([]);
  const [faculty, setFaculty] = useState<any[]>([]);
  const [batches, setBatches] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/admin/users', { params: { role: 'student' } }),
      api.get('/admin/users', { params: { role: 'faculty' } }),
      api.get('/admin/batches'),
      api.get('/admin/courses'),
    ])
      .then(([studentResponse, facultyResponse, batchResponse, courseResponse]) => {
        setStudents(studentResponse.data.users);
        setFaculty(facultyResponse.data.users);
        setBatches(batchResponse.data.batches);
        setCourses(courseResponse.data.courses);
      })
      .catch(() => toast.error('Unable to load attendance filters'));
  }, []);

  useEffect(() => {
    const params: Record<string, string> = {
      date: filters.date,
      period: filters.period,
    };
    for (const key of ['student', 'faculty', 'batch', 'course'] as const) {
      if (filters[key]) params[key] = filters[key];
    }

    setLoading(true);
    api.get('/admin/attendance', { params })
      .then((response) => {
        setRecords(response.data.records);
        setSummary(response.data.summary);
      })
      .catch((error) => {
        toast.error(error.response?.data?.message || 'Unable to load attendance');
      })
      .finally(() => setLoading(false));
  }, [filters]);

  const setFilter = (key: keyof AttendanceFilters, value: string) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  return (
    <DashboardShell nav={adminNav} title="Student Attendance">
      <div className="mb-6">
        <h2 className="text-xl font-black text-slate-950">Campus attendance report</h2>
        <p className="mt-1 text-sm text-slate-500">Review student check-in and check-out records across all assigned courses and batches.</p>
      </div>

      <section className="card mb-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <label className="text-sm font-semibold text-slate-700">
            Student
            <select className="input mt-1" value={filters.student} onChange={(event) => setFilter('student', event.target.value)}>
              <option value="">All students</option>
              {students.map((student) => <option key={student._id} value={student._id}>{student.name} ({student.email})</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold text-slate-700">
            Faculty
            <select className="input mt-1" value={filters.faculty} onChange={(event) => setFilter('faculty', event.target.value)}>
              <option value="">All faculty</option>
              {faculty.map((teacher) => <option key={teacher._id} value={teacher._id}>{teacher.name}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold text-slate-700">
            Batch
            <select className="input mt-1" value={filters.batch} onChange={(event) => setFilter('batch', event.target.value)}>
              <option value="">All batches</option>
              {batches.map((batch) => <option key={batch._id} value={batch._id}>{batch.name}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold text-slate-700">
            Course
            <select className="input mt-1" value={filters.course} onChange={(event) => setFilter('course', event.target.value)}>
              <option value="">All courses</option>
              {courses.map((course) => <option key={course._id} value={course._id}>{course.name}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold text-slate-700">
            Report period
            <select className="input mt-1" value={filters.period} onChange={(event) => setFilter('period', event.target.value)}>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </label>
          <label className="text-sm font-semibold text-slate-700">
            Date
            <input className="input mt-1" type="date" value={filters.date} onChange={(event) => setFilter('date', event.target.value)} />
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
              <tr><td colSpan={7} className="py-8 text-center text-slate-500">No attendance records for these filters.</td></tr>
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
