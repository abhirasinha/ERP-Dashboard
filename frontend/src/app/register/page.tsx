'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Mail, Phone, UserRound } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '@/lib/auth';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      await register({ ...form, role: 'student' });
      toast.success('Account created successfully');
      router.push('/student');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Unable to create account');
    } finally {
      setLoading(false);
    }
  };

  const update = (field: keyof typeof form, value: string) => setForm((current) => ({ ...current, [field]: value }));

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="grid min-h-screen lg:grid-cols-[.9fr_1.1fr]">
        <section className="relative hidden overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute inset-0 subtle-grid opacity-20" />
          <Link href="/" className="relative flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-xl font-black">M</span><span className="text-lg font-black">MARGUS</span></Link>
          <div className="relative">
            <h1 className="text-5xl font-black leading-tight">MARGUS A smarter way to prepare.</h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-indigo-100">Join MARGUS for structured learning, clear progress and expert support.</p>
          </div>
          <p className="relative text-xs text-indigo-200"></p>
        </section>
        <section className="flex items-center justify-center px-4 py-10 sm:px-8">
          <div className="w-full max-w-lg">
            <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600"><ArrowLeft className="h-4 w-4" /> Back to website</Link>
            <div className="card p-6 sm:p-8">
              <h2 className="text-3xl font-black">Create student account</h2>
              <p className="mt-2 text-sm text-slate-500">Start your MARGUS learning journey.</p>
              <form onSubmit={submit} className="mt-7 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="label" htmlFor="name">Full name</label>
                  <div className="relative"><UserRound className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" /><input id="name" required value={form.name} onChange={(event) => update('name', event.target.value)} className="input pl-10" placeholder="Priya Sharma" /></div>
                </div>
                <div className="sm:col-span-2">
                  <label className="label" htmlFor="email">Email address</label>
                  <div className="relative"><Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" /><input id="email" type="email" required value={form.email} onChange={(event) => update('email', event.target.value)} className="input pl-10" placeholder="you@example.com" /></div>
                </div>
                <div>
                  <label className="label" htmlFor="phone">Phone</label>
                  <div className="relative"><Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" /><input id="phone" value={form.phone} onChange={(event) => update('phone', event.target.value)} className="input pl-10" placeholder="+91 98765 43210" /></div>
                </div>
                <div>
                  <label className="label" htmlFor="password">Password</label>
                  <input id="password" type="password" required minLength={6} value={form.password} onChange={(event) => update('password', event.target.value)} className="input" placeholder="Minimum 6 characters" />
                </div>
                <button type="submit" disabled={loading} className="btn-primary py-3 sm:col-span-2">{loading ? 'Creating account…' : 'Create student account'}</button>
              </form>
              <p className="mt-6 text-center text-sm text-slate-500">Already have an account? <Link href="/login" className="font-bold text-indigo-600 hover:text-indigo-700">Sign in</Link></p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
