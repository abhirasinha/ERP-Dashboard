'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import DashboardShell from '@/components/DashboardShell';
import { adminNav } from '@/lib/navigation';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({ instituteName: 'MARGUS Coaching Institute', supportEmail: 'info@margus.com', phone: '+91 99999 99999' });

  useEffect(() => {
    const stored = localStorage.getItem('margus-admin-settings');
    if (stored) setSettings(JSON.parse(stored));
  }, []);

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    localStorage.setItem('margus-admin-settings', JSON.stringify(settings));
    toast.success('Settings saved');
  };

  return (
    <DashboardShell nav={adminNav} title="Settings">
      <section className="card max-w-3xl">
        <h2 className="text-xl font-black">Institute settings</h2>
        <p className="mt-2 text-sm text-slate-500">Update the basic contact details displayed across the portal.</p>
        <form onSubmit={save} className="mt-7 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2"><label className="label">Institute name</label><input required value={settings.instituteName} onChange={(event) => setSettings({ ...settings, instituteName: event.target.value })} className="input" /></div>
          <div><label className="label">Support email</label><input required type="email" value={settings.supportEmail} onChange={(event) => setSettings({ ...settings, supportEmail: event.target.value })} className="input" /></div>
          <div><label className="label">Phone</label><input required value={settings.phone} onChange={(event) => setSettings({ ...settings, phone: event.target.value })} className="input" /></div>
          <button type="submit" className="btn-primary sm:col-span-2">Save settings</button>
        </form>
      </section>
    </DashboardShell>
  );
}
