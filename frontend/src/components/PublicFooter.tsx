import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function PublicFooter() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="page-container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-lg font-black text-white">
              M
            </span>
            <span className="text-lg font-black text-white">MARGUS</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
            Modern coaching, expert mentorship and measurable progress for competitive exam aspirants.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Explore</h3>
          <div className="mt-4 space-y-3 text-sm">
            <Link href="/courses" className="block hover:text-white">Courses</Link>
            <Link href="/faculty-public" className="block hover:text-white">Faculty</Link>
            <Link href="/admission" className="block hover:text-white">Admission</Link>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Portals</h3>
          <div className="mt-4 space-y-3 text-sm">
            <Link href="/login" className="block hover:text-white">Student Portal</Link>
            <Link href="/login" className="block hover:text-white">Faculty Portal</Link>
            <Link href="/login" className="block hover:text-white">Admin Portal</Link>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h3>

          <div className="mt-4 space-y-4 text-sm text-slate-400">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
              <div>
                <p className="font-semibold text-white">Margus Institute</p>
                <p className="mt-1 leading-6">
                  C-4, First Floor, near SBI, South City, Block B,
                  Old DLF Colony, Sector 14, Gurugram, Haryana 122007
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=C-4,+First+Floor,+near+SBI,+South+City,+Block+B,+Old+DLF+Colony,+Sector+14,+Gurugram,+Haryana+122007"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block font-semibold text-indigo-400 hover:text-indigo-300"
                >
                  Get Directions →
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
              <div>
                <a
                  href="tel:+917976481589"
                  className="font-semibold text-white hover:text-indigo-300"
                >
                  +91 79764 81589
                </a>
                <p className="mt-1 leading-6">
                  Speak with our admission and counselling team.
                </p>
                <a
                  href="tel:+917976481589"
                  className="mt-2 inline-block font-semibold text-indigo-400 hover:text-indigo-300"
                >
                  Call Now →
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
              <a
                href="mailto:info@margusinstitute.com"
                className="font-semibold text-white hover:text-indigo-300"
              >
                info@margusinstitute.com
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} MARGUS Coaching Institute. All rights reserved.
      </div>
    </footer>
  );
}