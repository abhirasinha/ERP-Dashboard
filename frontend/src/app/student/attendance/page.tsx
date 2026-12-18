'use client';

import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { api } from '@/lib/api';
import toast from 'react-hot-toast';
import { Calendar, CheckCircle2, MapPin, Timer } from 'lucide-react';
import { formatDate, formatTime } from '@/lib/utils/helpers';

const nav = [
  { href: '/student', label: 'Dashboard', icon: Calendar },
  { href: '/student/attendance', label: 'Attendance', icon: MapPin },
];

export default function StudentAttendance() {
  const [today, setToday] = useState<any>(null);
  const [history, setHistory] = useState<any>({ records: [], percentage: 0 });
  const [busy, setBusy] = useState(false);

  const load = async () => {
    try {
      const [todayResponse, historyResponse] = await Promise.all([api.get('/attendance/today'), api.get('/attendance/me')]);
      setToday(todayResponse.data.record);
      setHistory(historyResponse.data);
    } catch {
      toast.error('Unable to load attendance');
    }
  };

  useEffect(() => { load(); }, []);

  const hasValidCheckIn =
    Boolean(today?.checkIn?.time) &&
    today.checkIn.withinGeofence !== false &&
    today.checkIn.valid !== false;

  const useLocation = (action: 'check-in' | 'check-out') => {
    if (!navigator.geolocation) return toast.error('Geolocation is not supported by this browser');
    setBusy(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const response = await api.post(`/attendance/${action}`, {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy,
          });
          toast.success(response.data.message);
          await load();
        } catch (error: any) {
          toast.error(error.response?.data?.message || 'Attendance update failed');
        } finally {
          setBusy(false);
        }
      },
      (error) => {
        toast.error(`Location error: ${error.message}`);
        setBusy(false);
      },
      { enableHighAccuracy: true, timeout: 15000 }
    );
  };

  return (
    <DashboardShell nav={nav} title="My Attendance">
      <section className="grid gap-6 lg:grid-cols-[1fr_.42fr]">
        <div className="card">
          <div className="flex items-start justify-between gap-4">
            <div><p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Today&apos;s attendance</p><h2 className="mt-2 text-2xl font-black">Campus check-in</h2></div>
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600"><MapPin className="h-5 w-5" /></span>
          </div>
          <div className="mt-6 rounded-2xl bg-slate-50 p-5">
            {today ? (
              <div className="grid gap-4 sm:grid-cols-3">
                <div><p className="text-xs text-slate-500">Check-in</p><p className="mt-1 font-bold">{formatTime(today.checkIn?.time)}</p></div>
                <div><p className="text-xs text-slate-500">Check-out</p><p className="mt-1 font-bold">{formatTime(today.checkOut?.time)}</p></div>
                <div><p className="text-xs text-slate-500">Status</p><span className={`mt-1 ${today.status === 'present' ? 'badge-green' : 'badge-red'}`}>{today.status}</span></div>
              </div>
            ) : <p className="text-sm text-slate-500">No attendance has been recorded today.</p>}
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button type="button" disabled={busy || hasValidCheckIn} onClick={() => useLocation('check-in')} className="btn-primary"><CheckCircle2 className="h-4 w-4" /> {busy ? 'Getting location…' : 'Check in'}</button>
            <button type="button" disabled={busy || !hasValidCheckIn || Boolean(today?.checkOut?.time)} onClick={() => useLocation('check-out')} className="btn-secondary"><Timer className="h-4 w-4" /> Check out</button>
          </div>
          <p className="mt-4 text-xs leading-5 text-slate-500">Location is verified against the institute campus. You must be within the configured geofence to be marked present.</p>
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
            <div>
              <p className="text-sm font-bold text-slate-900">Margus Institute campus</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                C-4, First Floor, near SBI, South City, Block B, Old DLF Colony, Sector 14, Gurugram, Haryana 122007
              </p>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=28.4709493%2C77.0446514"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-semibold text-indigo-700 hover:text-indigo-900"
              >
                Get directions to campus
              </a>
            </div>
          </div>
        </div>
        <div className="card flex flex-col justify-center text-center">
          <p className="text-sm font-semibold text-slate-500">Attendance rate</p>
          <p className="mt-3 text-5xl font-black gradient-text">{history.percentage}%</p>
          <p className="mt-3 text-xs text-slate-500">Based on {history.records.length} recorded days</p>
        </div>
      </section>

      <section className="table-wrap mt-6">
        <table className="data-table">
          <thead><tr><th>Date</th><th>Check-in</th><th>Check-out</th><th>Duration</th><th>Status</th></tr></thead>
          <tbody>
            {history.records.map((record: any) => (
              <tr key={record._id}>
                <td>{formatDate(record.date)}</td>
                <td>{formatTime(record.checkIn?.time)}</td>
                <td>{formatTime(record.checkOut?.time)}</td>
                <td>{record.durationMinutes ? `${record.durationMinutes}m` : '—'}</td>
                <td><span className={record.status === 'present' ? 'badge-green' : 'badge-red'}>{record.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </DashboardShell>
  );
}
