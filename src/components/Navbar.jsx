import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Plans', href: '#plans' },
  { label: 'Timings & Map', href: '#location' },
];

export default function Navbar({ onBookTrial }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0A0D]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="flex h-9 w-9 items-center justify-center border border-[#E11D48]/60 bg-[#E11D48]/10 font-display text-lg font-extrabold tracking-wider text-white">
            ME
          </div>
          <div>
            <span className="block font-display text-xl font-extrabold uppercase tracking-wider text-white leading-none">
              Muscle Engineer Gym
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400">
              Shivamogga
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:+${GYM_INFO.phoneRaw}`}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-zinc-300 transition-colors hover:text-white"
          >
            <Phone className="h-3.5 w-3.5 text-[#E11D48]" />
            <span>{GYM_INFO.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={onBookTrial}
            className="cursor-pointer bg-[#E11D48] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#BE123C]"
          >
            Book Free Trial
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center border border-white/10 p-2 text-zinc-300 hover:text-white md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0A0A0D] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-zinc-300 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-3">
              <a
                href={`tel:+${GYM_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-2 border border-white/15 py-2.5 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4 text-[#E11D48]" />
                Call {GYM_INFO.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookTrial();
                }}
                className="w-full bg-[#E11D48] py-2.5 text-sm font-bold uppercase tracking-wider text-white"
              >
                Book Free Trial
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
