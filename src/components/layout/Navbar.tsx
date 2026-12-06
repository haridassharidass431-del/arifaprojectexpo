import { Menu, Rocket, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { COLLEGE_ASSETS } from '../../config/eventConfig';
import { useEventConfig } from '../../context/EventContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/events', label: 'Events' },
  { to: '/contact', label: 'Contact & Schools' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { settings } = useEventConfig();

  return (
    <header className="no-print sticky top-0 z-50 border-b border-white/10 bg-[#080D2B]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 focus:outline-none">
          <div className="rounded-xl bg-white px-2.5 py-1 shadow-md shadow-black/25">
            <img
              src={COLLEGE_ASSETS.officialLogo}
              alt={`${settings.collegeName} Official Logo`}
              className="h-9 w-auto object-contain sm:h-11"
            />
          </div>
          <div className="min-w-0">
            <p className="max-w-[28vw] truncate font-display text-xs font-bold tracking-wide text-[#00D9FF] sm:max-w-none sm:text-sm sm:tracking-wider">
              {settings.eventName}
            </p>
            <p className="hidden text-[11px] font-medium tracking-wide text-slate-300 sm:block">
              {settings.eventDate} • Nagapattinam
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-white/12 text-[#00D9FF]'
                    : 'text-slate-200 hover:bg-white/8 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            to="/register"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FFC928] to-[#ffb300] px-2.5 py-2 text-xs font-extrabold text-[#080D2B] shadow-lg shadow-[#FFC928]/25 transition-all hover:scale-[1.03] hover:shadow-[#FFC928]/45 active:scale-[0.98] sm:gap-2 sm:px-4 sm:text-sm"
          >
            <Rocket className="h-4 w-4" />
            <span>Register</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-white/10 lg:hidden"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#080D2B]/98 px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-xl px-4 text-sm font-semibold ${
                    isActive
                      ? 'bg-[#1746D2]/35 text-[#00D9FF]'
                      : 'text-slate-200 hover:bg-white/8'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/register"
              onClick={() => setOpen(false)}
              className="mt-2 flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FFC928] to-[#ffb300] px-4 text-base font-extrabold text-[#080D2B]"
            >
              <Rocket className="h-4 w-4" />
              Register Your Team
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
