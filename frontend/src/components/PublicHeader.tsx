'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const links = [
  { href: '/courses', label: 'Courses' },
  { href: '/faculty-public', label: 'Faculty' },
  { href: '/admission', label: 'Admission' },
  { href: '/contact', label: 'Contact' },
];

export default function PublicHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#d9b66b]/30 bg-white shadow-xl shadow-slate-900/10">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex min-h-[76px] items-center justify-between gap-5 py-2">

          <Link href="/" aria-label="MARGUS Coaching Institute home" className="group flex min-w-0 shrink items-center gap-2.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#c89b3c] bg-[#102b50] text-lg font-black text-[#f5d58c] shadow-sm sm:h-12 sm:w-12">
              M
            </span><span className="flex min-w-0 flex-col">
  <span className="truncate text-sm font-black tracking-tight text-[#102b50] sm:text-xl">
    MARGUS <span className="text-[#bd8b2e]">CIVIL SERVICES — IAS & PCS INSTITUTE</span>
  </span>
  <span className="mt-0.5 truncate text-[8px] font-bold uppercase tracking-[0.08em] text-[#bd8b2e] sm:text-[10px] sm:tracking-[0.12em]">
    Best IAS/PCS Coaching Centre in Gurgaon | SSC, CLAT, NDA, UGC NET & Other Competitive Exams
  </span>
</span>
            
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? 'page' : undefined}
                className={`text-sm font-semibold transition hover:text-[#bd8b2e] ${pathname === link.href ? 'text-[#bd8b2e]' : 'text-[#102b50]'}`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/login"
              className="text-sm font-semibold text-[#102b50] transition hover:text-[#bd8b2e]"
            >
              Login
            </Link>

            <Link
              href="/admission"
              className="contact-glow group relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#d7a744] to-[#f5d58c] px-5 py-3 text-sm font-extrabold text-[#102344] shadow-lg transition hover:-translate-y-0.5"
            >
              Apply Now
              <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </nav>

          <button
            type="button"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-[#102b50] lg:hidden"
          >
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

          {open && (
            <nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="overflow-hidden border-t border-slate-200 pb-5 lg:hidden"
            >
              <div className="flex flex-col gap-1 pt-4">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === link.href ? 'page' : undefined}
                    className={`rounded-lg px-4 py-3 text-sm font-semibold ${pathname === link.href ? 'bg-[#fff7df] text-[#9a721f]' : 'text-[#102b50] hover:bg-blue-50'}`}
                  >
                    {link.label}
                  </Link>
                ))}

                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm font-semibold text-[#102b50] hover:bg-blue-50"
                >
                  Login
                </Link>

                <Link
                  href="/admission"
                  onClick={() => setOpen(false)}
                  className="contact-glow mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#d7a744] to-[#f5d58c] px-5 py-3.5 text-sm font-extrabold text-[#102344]"
                >
                  Apply Now <ArrowUpRight size={17} />
                </Link>
              </div>
            </nav>
          )}
      </div>

      <style jsx>{`
        .contact-glow {
          animation: goldGlow 2.5s ease-in-out infinite;
        }
        @keyframes goldGlow {
          0%, 100% {
            box-shadow: 0 0 8px rgba(230, 184, 92, 0.25), 0 0 18px rgba(230, 184, 92, 0.12);
          }
          50% {
            box-shadow: 0 0 14px rgba(230, 184, 92, 0.65), 0 0 30px rgba(230, 184, 92, 0.3);
          }
        }
      `}</style>
    </header>
  );
}