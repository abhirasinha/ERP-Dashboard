import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, Clock, GraduationCap } from 'lucide-react';
import PublicHeader from '@/components/PublicHeader';
import PublicFooter from '@/components/PublicFooter';

const courses = [
  { name: 'SSC CGL', category: 'SSC', duration: '12 months', fee: '₹35,000', description: 'Complete Tier 1 and Tier 2 preparation with chapter-wise practice.', points: ['Live classes', 'Weekly mock tests', 'Personal doubt support'] },
  { name: 'NDA Foundation', category: 'Defence', duration: '12 months', fee: '₹45,000', description: 'A structured pathway for written exam preparation and interview readiness.', points: ['Concept sessions', 'Current affairs', 'Performance reviews'] },
  { name: 'CLAT', category: 'Law Entrance', duration: '12 months', fee: '₹55,000', description: 'Comprehensive preparation for legal reasoning and national law entrances.', points: ['Legal reasoning', 'Current affairs', 'Full-length mocks'] },
  { name: 'UGC NET / JRF', category: 'Research', duration: '6 months', fee: '₹22,000', description: 'Focused Paper 1 and Paper 2 preparation led by subject experts.', points: ['Subject guidance', 'Research aptitude', 'Answer writing'] },
];

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <PublicHeader />
      <main>
        <section className="border-b border-indigo-100 bg-gradient-to-b from-indigo-50 to-white py-16 sm:py-20">
          <div className="page-container text-center">
            <span className="badge-blue">Programs for every goal</span>
            <h1 className="mt-5 text-4xl font-black sm:text-5xl">Courses designed for <span className="gradient-text">real results</span></h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600">Structured learning plans, expert faculty and consistent assessment — built around your exam.</p>
          </div>
        </section>
        <section className="page-container py-14 sm:py-20">
          <div className="grid gap-6 lg:grid-cols-2">
            {courses.map((course) => (
              <article key={course.name} className="card-interactive">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600"><BookOpen className="h-6 w-6" /></span>
                    <div>
                      <span className="badge-blue">{course.category}</span>
                      <h2 className="mt-3 text-2xl font-black">{course.name}</h2>
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 px-4 py-3 text-sm">
                    <p className="text-slate-500">Course fee</p>
                    <p className="mt-1 font-black text-slate-950">{course.fee}</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-6 text-slate-600">{course.description}</p>
                <div className="mt-5 flex items-center gap-2 text-sm text-slate-500"><Clock className="h-4 w-4" /> {course.duration}</div>
                <div className="mt-5 grid gap-2 sm:grid-cols-3">
                  {course.points.map((point) => <span key={point} className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle2 className="h-4 w-4 text-green-600" /> {point}</span>)}
                </div>
                <Link href="/admission" className="btn-primary mt-6">Apply for this course <ArrowRight className="h-4 w-4" /></Link>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-3xl bg-slate-950 px-6 py-10 text-center text-white sm:px-10">
            <GraduationCap className="mx-auto h-8 w-8 text-indigo-400" />
            <h2 className="mt-4 text-2xl font-black">Not sure which course fits?</h2>
            <p className="mt-2 text-sm text-slate-400">Talk with our academic counsellor and choose the right preparation plan.</p>
            <Link href="/contact" className="btn-primary mt-6">Talk to a counsellor</Link>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
