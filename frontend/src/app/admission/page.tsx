'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { CheckCircle2, GraduationCap, ShieldCheck } from 'lucide-react';
import PublicHeader from '@/components/PublicHeader';
import PublicFooter from '@/components/PublicFooter';

export default function AdmissionPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setLoading(false);
    setSubmitted(true);
    toast.success('Admission request submitted');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <PublicHeader />
      <main className="page-container py-12 sm:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <section className="rounded-[2rem] bg-gradient-to-br from-indigo-600 to-violet-700 p-7 text-white sm:p-10">
            <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider">Admissions open</span>
            <h1 className="mt-6 text-4xl font-black sm:text-5xl">Start your exam journey today.</h1>
            <p className="mt-5 text-base leading-7 text-indigo-100">Share your details and our academic counsellor will help you choose the right course.</p>
            <div className="mt-8 space-y-4">
              {['Personalized course guidance', 'Flexible batch options', 'Transparent fee plans'].map((item) => (
                <p key={item} className="flex items-center gap-3 text-sm font-semibold"><CheckCircle2 className="h-5 w-5 text-indigo-200" /> {item}</p>
              ))}
            </div>
            <div className="mt-10 rounded-2xl bg-white/10 p-5">
              <ShieldCheck className="h-5 w-5" />
              <p className="mt-3 text-sm leading-6 text-indigo-100">Your information is used only to contact you about admission and course guidance.</p>
            </div>
          </section>

          <section className="card p-6 sm:p-8">
            {submitted ? (
              <div className="py-12 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700"><CheckCircle2 className="h-8 w-8" /></span>
                <h2 className="mt-6 text-2xl font-black">Request received</h2>
                <p className="mt-3 text-sm text-slate-600">Our counsellor will contact you shortly with the next steps.</p>
                <button type="button" onClick={() => setSubmitted(false)} className="btn-secondary mt-6">Submit another request</button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><GraduationCap className="h-5 w-5" /></span>
                  <div><h2 className="text-xl font-black">Admission enquiry</h2><p className="text-sm text-slate-500">Complete the form below</p></div>
                </div>
                <form onSubmit={submit} className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div><label className="label">Full name</label><input required className="input" name="name" placeholder="Your full name" /></div>
                  <div><label className="label">Phone</label><input required className="input" name="phone" type="tel" placeholder="+91 98765 43210" /></div>
                  <div className="sm:col-span-2"><label className="label">Email</label><input required className="input" name="email" type="email" placeholder="you@example.com" /></div>
                  <div><label className="label">Interested course</label><select required className="input" name="course"><option value="">Select course</option><option>SSC CGL</option><option>NDA Foundation</option><option>CLAT</option><option>UGC NET / JRF</option></select></div>
                  <div><label className="label">Preferred mode</label><select required className="input" name="mode"><option value="">Select mode</option><option>Online</option><option>Offline</option><option>Hybrid</option></select></div>
                  <div className="sm:col-span-2"><label className="label">Message</label><textarea className="input min-h-28 resize-y" name="message" placeholder="Tell us about your goals" /></div>
                  <button disabled={loading} type="submit" className="btn-primary sm:col-span-2">{loading ? 'Submitting…' : 'Submit admission request'}</button>
                </form>
              </>
            )}
          </section>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
