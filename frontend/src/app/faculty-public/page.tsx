import Link from 'next/link';
import { ArrowRight, Award, BookOpen, GraduationCap, Users } from 'lucide-react';
import PublicHeader from '@/components/PublicHeader';
import PublicFooter from '@/components/PublicFooter';

const faculty = [
  {
    name: 'Dr. Ram Sir',
    subject: 'IAS & PCS Specialization — Polity, History & Current Affairs',
    experience: '10+ years',
    initials: 'RS',
    color: 'from-blue-500 to-indigo-500',
  },
  {
    name: 'Dr. Abhishek Sir',
    subject: 'Quantitative Aptitude',
    experience: '8+ years',
    initials: 'AS',
    color: 'from-indigo-500 to-violet-500',
  },
  {
    name: 'Ananya Sharma',
    subject: 'English & Reasoning',
    experience: '7+ years',
    initials: 'AS',
    color: 'from-violet-500 to-fuchsia-500',
  },
  
  {
    name: 'Col. Vikram Singh',
    subject: 'NDA & Defence',
    experience: '12+ years',
    initials: 'VS',
    color: 'from-sky-500 to-blue-500',
  },
  {
    name: 'Meera Iyer',
    subject: 'Legal Reasoning',
    experience: '9+ years',
    initials: 'MI',
    color: 'from-emerald-500 to-teal-500',
  },
];

export default function FacultyPublicPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <PublicHeader />
      <main>
        <section className="border-b border-indigo-100 bg-gradient-to-b from-indigo-50 to-white py-16 sm:py-20">
          <div className="page-container text-center">
            <span className="badge-blue">Learn from the best</span>
            <h1 className="mt-5 text-4xl font-black sm:text-5xl">Faculty that makes <span className="gradient-text">learning clear</span></h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600">Experienced educators, thoughtful mentors and practical exam strategists.</p>
          </div>
        </section>
        <section className="page-container py-14 sm:py-20">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {faculty.map((member) => (
              <article key={member.name} className="card-interactive text-center">
                <div className={`mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${member.color} text-xl font-black text-white shadow-lg`}>{member.initials}</div>
                <h2 className="mt-5 text-lg font-black">{member.name}</h2>
                <p className="mt-1 text-sm font-semibold text-indigo-600">{member.subject}</p>
                <p className="mt-3 text-xs text-slate-500">{member.experience} experience</p>
              </article>
            ))}
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              [Users, 'Student-first teaching', 'Every session is designed around clarity and confidence.'],
              [Award, 'Exam-focused strategy', 'Learn proven methods for speed and accuracy.'],
              [GraduationCap, 'Continuous mentoring', 'Regular guidance keeps preparation on track.'],
            ].map(([Icon, title, text]) => {
              const ItemIcon = Icon as typeof Users;
              return (
                <div key={title as string} className="card">
                  <ItemIcon className="h-5 w-5 text-indigo-600" />
                  <h3 className="mt-4 font-bold">{title as string}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text as string}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <Link href="/admission" className="btn-primary">Join a MARGUS course <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
