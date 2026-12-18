import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import PublicHeader from '@/components/PublicHeader';
import PublicFooter from '@/components/PublicFooter';

const courses = [
  { name: 'SSC CGL', category: 'SSC', description: 'Complete Tier 1 and Tier 2 preparation with focused practice.', icon: BookOpen },
  { name: 'NDA Foundation', category: 'Defence', description: 'Written exam preparation with strategy and performance reviews.', icon: ShieldCheck },
  { name: 'CLAT', category: 'Law Entrance', description: 'Legal reasoning, current affairs and mock test mastery.', icon: GraduationCap },
  { name: 'UGC NET / JRF', category: 'Research', description: 'Paper 1 and Paper 2 preparation led by subject experts.', icon: Award },
];

const features = [
  { icon: Users, title: 'Expert faculty', text: 'Learn from experienced mentors with structured guidance.' },
  { icon: CalendarCheck, title: 'Smart schedules', text: 'Plan classes, revisions and test preparation in one place.' },
  { icon: BarChart3, title: 'Progress analytics', text: 'Understand strengths and improve with clear performance insights.' },
  { icon: MapPin, title: 'Secure attendance', text: 'Accurate campus attendance with location verification.' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />

      <main>
        <section className="relative overflow-hidden border-b border-indigo-100 bg-gradient-to-b from-indigo-50/80 via-white to-white">
          <div className="subtle-grid absolute inset-0 opacity-60" />
          <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl" />
          <div className="absolute -right-20 top-10 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl" />
          <div className="page-container relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.08fr_.92fr] lg:py-28">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 shadow-sm">
                <Sparkles className="h-3.5 w-3.5" /> Trusted by 10,000+ aspirants
              </span>
              <h1 className="mt-6 max-w-3xl text-4xl font-black leading-[1.08] text-slate-950 sm:text-5xl lg:text-6xl">
                MARGUS Build the confidence to <span className="gradient-text">ace your exam.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                Expert coaching, live classes, mock tests and personalized progress tracking — all organized in one modern learning portal.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/admission" className="btn-primary px-6 py-3 text-base">
                  Start your journey <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/courses" className="btn-secondary px-6 py-3 text-base">
                  Explore courses
                </Link>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-3 border-t border-slate-200 pt-6">
                {[
                  ['92%', 'Success rate'],
                  ['50+', 'Expert faculty'],
                  ['10+', 'Exam programs'],
                ].map(([value, label]) => (
                  <div key={label}>
                    <div className="text-xl font-black text-slate-950 sm:text-2xl">{value}</div>
                    <div className="mt-1 text-xs text-slate-500 sm:text-sm">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute inset-10 rounded-full bg-indigo-400/20 blur-3xl" />
              <div className="relative rounded-[2rem] border border-white/70 bg-white/75 p-4 shadow-2xl shadow-indigo-200/60 backdrop-blur-xl sm:p-6">
                <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 p-6 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-indigo-200">Today&apos;s progress</p>
                      <p className="mt-2 text-2xl font-black">Keep going!</p>
                    </div>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                      <Award className="h-6 w-6" />
                    </span>
                  </div>
                  <div className="mt-8">
                    <div className="mb-2 flex justify-between text-sm"><span>Weekly goal</span><span className="font-bold">78%</span></div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/20"><div className="h-full w-[78%] rounded-full bg-white" /></div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {[
                    ['12', 'Classes attended'],
                    ['86%', 'Average score'],
                    ['24', 'Tests completed'],
                    ['7', 'Day streak'],
                  ].map(([value, label]) => (
                    <div key={label} className="rounded-2xl border border-slate-100 bg-white p-4">
                      <div className="text-xl font-black text-slate-950">{value}</div>
                      <div className="mt-1 text-xs text-slate-500">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="page-container py-16 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">A better way to prepare</p>
            <h2 className="section-title mt-3">Everything you need to succeed</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">A complete learning experience built for focus, consistency and measurable outcomes.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card-interactive">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-slate-50 py-16 sm:py-20">
          <div className="page-container">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">Popular programs</p>
                <h2 className="section-title mt-3">Choose your path</h2>
              </div>
              <Link href="/courses" className="btn-secondary self-start sm:self-auto">View all courses <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {courses.map(({ name, category, description, icon: Icon }) => (
                <Link key={name} href="/courses" className="card-interactive group">
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="badge-blue">{category}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-black">{name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-indigo-600">Learn more <ArrowRight className="h-4 w-4" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="page-container py-16 sm:py-20">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 px-6 py-12 text-white sm:px-12 sm:py-16">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <h2 className="text-3xl font-black sm:text-4xl">Ready to take the next step?</h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-indigo-100">Join MARGUS and get the structure, mentorship and tools to turn your preparation into performance.</p>
                <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
                  <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Expert mentors</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Flexible learning</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Progress tracking</span>
                </div>
              </div>
              <Link href="/admission" className="btn-secondary border-white/30 bg-white text-indigo-700 hover:bg-indigo-50">Apply for admission <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
