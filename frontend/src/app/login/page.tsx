'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '@/lib/auth';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      const user = await login(email, password);
      toast.success(`Welcome, ${user.name}`);
      const portalByRole = {
        admin: '/admin',
        faculty: '/faculty',
        student: '/student',
      } as const;
      router.replace(portalByRole[user.role]);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Unable to sign in');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="grid min-h-screen lg:grid-cols-[1fr_1.08fr]">
        <section className="relative hidden overflow-hidden bg-slate-950 px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute inset-0 subtle-grid opacity-20" />
          <div className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl" />
          <div className="absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />
          <Link href="/" className="relative flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-xl font-black">M</span>
            <span className="text-lg font-black">MARGUS</span>
          </Link>
          <div className="relative max-w-xl">
            
            <h1 className="mt-6 text-5xl font-black leading-tight">MARGUS Coaching Institute Your learning workspace, in one place.</h1>
            <p className="mt-5 text-base leading-7 text-slate-300">Manage courses, attendance, assignments, tests and progress through a single secure experience.</p>
          </div>
          <p className="relative text-xs text-slate-500">© {new Date().getFullYear()} MARGUS Coaching Institute</p>
        </section>

        <section className="flex items-center justify-center px-4 py-10 sm:px-8">
          <div className="w-full max-w-md">
            <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600"><ArrowLeft className="h-4 w-4" /> Back to website</Link>
            <div className="card p-6 sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600"><LockKeyhole className="h-5 w-5" /></span>
              <h2 className="mt-5 text-3xl font-black">Welcome back</h2>
              <p className="mt-2 text-sm text-slate-500">Sign in to your admin, faculty, or student portal.</p>

              <form onSubmit={submit} className="mt-7 space-y-5">
                <div>
                  <label className="label" htmlFor="email">Email address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input id="email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="input pl-10" placeholder="you@example.com" />
                  </div>
                </div>
                <div>
                  <label className="label" htmlFor="password">Password</label>
                  <div className="relative">
                    <LockKeyhole className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input id="password" type={showPassword ? 'text' : 'password'} required value={password} onChange={(event) => setPassword(event.target.value)} className="input px-10" placeholder="Enter your password" />
                    <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-3 text-slate-400 hover:text-slate-700">
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full py-3">{loading ? 'Signing in…' : 'Sign in securely'}</button>
              </form>

              {/* <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Demo accounts</p>
                <div className="mt-3 grid gap-2">
                  {[
                    ['Admin', 'admin@margus.com', 'Admin@123'],
                    ['Faculty', 'faculty@margus.com', 'Faculty@123'],
                    ['Student', 'student@margus.com', 'Student@123'],
                  ].map(([label, demoEmail, demoPassword]) => (
                    <button key={label} type="button" onClick={() => fillDemo(demoEmail, demoPassword)} className="flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs hover:bg-white">
                      <span className="font-bold text-slate-700">{label}</span>
                      <span className="text-slate-500">{demoEmail}</span>
                    </button>
                  ))}
                </div>
              </div> */}
              <p className="mt-6 text-center text-sm text-slate-500">New student? <Link href="/register" className="font-bold text-indigo-600 hover:text-indigo-700">Create an account</Link></p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
