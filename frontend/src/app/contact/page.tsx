'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import PublicHeader from '@/components/PublicHeader';
import PublicFooter from '@/components/PublicFooter';

const contactItems: [typeof MapPin, string, string][] = [
  [MapPin, 'Visit us', 'C-4, First Floor, near SBI, South City, Block B, Old DLF Colony, Sector 14, Gurugram, Haryana 122007'],
  [Phone, 'Call us', '+91 79764 81589'],
  [Mail, 'Email us', 'info@margusinstitute.com'],
];

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setLoading(false);
    event.currentTarget.reset();
    toast.success('Message sent successfully');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <PublicHeader />
      <main className="page-container py-12 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <span className="badge-blue">We are here to help</span>
          <h1 className="mt-5 text-4xl font-black sm:text-5xl">Let&apos;s start a conversation</h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Questions about courses, batches or admissions? Our team will respond promptly.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[.75fr_1.25fr]">
          <section className="rounded-[2rem] bg-slate-950 p-7 text-white sm:p-9">
            <h2 className="text-2xl font-black">Contact information</h2>
            <div className="mt-7 space-y-5">
              {contactItems.map(([Icon, title, value]) => {
                const ItemIcon = Icon as typeof MapPin;
                return (
                  <div key={title} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                      <ItemIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {title}
                      </p>
                      <p className="mt-1 text-sm font-semibold">{value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="card p-6 sm:p-8">
            <h2 className="text-2xl font-black">Send a message</h2>
            <form onSubmit={submit} className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="label">Name</label>
                <input required className="input" name="name" placeholder="Your name" />
              </div>
              <div>
                <label className="label">Email</label>
                <input required type="email" className="input" name="email" placeholder="you@example.com" />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Subject</label>
                <input required className="input" name="subject" placeholder="How can we help?" />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Message</label>
                <textarea required className="input min-h-32 resize-y" name="message" placeholder="Write your message" />
              </div>
              <button disabled={loading} type="submit" className="btn-primary sm:col-span-2">
                {loading ? 'Sending…' : <>Send message <Send className="h-4 w-4" /></>}
              </button>
            </form>
          </section>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}