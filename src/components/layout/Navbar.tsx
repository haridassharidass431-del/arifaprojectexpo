import { Menu, Rocket, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { COLLEGE_ASSETS } from '../../config/eventConfig';
import { useEventConfig } from '../../context/EventContext';
import { useLanguage } from '../../context/LanguageContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/events', label: 'Events' },
  { to: '/contact', label: 'Contact & Schools' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [logoSpinning, setLogoSpinning] = useState(false);
  const { settings } = useEventConfig();
  const { language, setLanguage, t, formatDate } = useLanguage();
  const spinLogo = () => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLogoSpinning(true);
    }
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-white/10 bg-[#080D2B]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
        <Link
          to="/"
          onClick={spinLogo}
          className="brand-logo-link flex min-w-0 items-center gap-2 focus:outline-none sm:gap-3"
        >
          <div className="shrink-0 overflow-hidden rounded-full bg-white shadow-md shadow-black/25">
            <img
              src={COLLEGE_ASSETS.officialLogo}
              alt={t('Official college logo')}
              onAnimationEnd={() => setLogoSpinning(false)}
              className={`brand-logo-img h-11 w-11 rounded-full object-cover sm:h-16 sm:w-16 ${logoSpinning ? 'logo-spin-once' : ''}`}
            />
          </div>
          <div className="min-w-0">
            <p className="max-w-[42vw] truncate font-display text-[10px] font-bold tracking-normal text-[#00D9FF] sm:max-w-none sm:text-sm sm:tracking-wider">
              {settings.eventName}
            </p>
            <p className="hidden text-[11px] font-medium tracking-wide text-slate-300 sm:block">
              {formatDate(settings.eventDate)} • {t('Nagapattinam')}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={t('Primary Navigation')}>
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
              {t(item.label)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden items-center rounded-xl border border-white/15 bg-white/5 p-1 lg:flex" aria-label={t('Select language')}>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                language === 'en' ? 'bg-[#00D9FF]/20 text-[#00D9FF]' : 'text-slate-300 hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('ta')}
              aria-pressed={language === 'ta'}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                language === 'ta' ? 'bg-[#00D9FF]/20 text-[#00D9FF]' : 'text-slate-300 hover:text-white'
              }`}
            >
              தமிழ்
            </button>
          </div>
          <Link
            to="/register"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FFC928] to-[#ffb300] px-2.5 py-2 text-xs font-extrabold text-[#080D2B] shadow-lg shadow-[#FFC928]/25 transition-all hover:scale-[1.03] hover:shadow-[#FFC928]/45 active:scale-[0.98] sm:gap-2 sm:px-4 sm:text-sm"
          >
            <Rocket className="h-4 w-4" />
            <span className="hidden min-[360px]:inline">{t('Register')}</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-white/10 lg:hidden"
            aria-label={t(open ? 'Close navigation menu' : 'Open navigation menu')}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#080D2B]/98 px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label={t('Mobile Navigation')}>
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-2" aria-label={t('Select language')}>
              <span className="px-2 text-xs font-semibold text-slate-300">{t('Select language')}</span>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  aria-pressed={language === 'en'}
                  className={`min-h-9 rounded-lg px-3 text-xs font-bold ${
                    language === 'en' ? 'bg-[#00D9FF]/20 text-[#00D9FF]' : 'text-slate-300'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('ta')}
                  aria-pressed={language === 'ta'}
                  className={`min-h-9 rounded-lg px-3 text-xs font-bold ${
                    language === 'ta' ? 'bg-[#00D9FF]/20 text-[#00D9FF]' : 'text-slate-300'
                  }`}
                >
                  தமிழ்
                </button>
              </div>
            </div>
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
                {t(item.label)}
              </NavLink>
            ))}
            <Link
              to="/register"
              onClick={() => setOpen(false)}
              className="mt-2 flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FFC928] to-[#ffb300] px-4 text-base font-extrabold text-[#080D2B]"
            >
              <Rocket className="h-4 w-4" />
              {t('Register Your Team')}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
