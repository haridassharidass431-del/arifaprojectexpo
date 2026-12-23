import { Activity, Lightbulb, Rocket, Sparkles, Trophy, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEventConfig } from '../context/EventContext';
import { useLanguage } from '../context/LanguageContext';

export function EventsPage() {
  const { settings } = useEventConfig();
  const { t, formatDate } = useLanguage();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="events-hero-panel relative overflow-hidden rounded-3xl border border-[#FFC928]/35 p-6 sm:p-10">
          <div className="events-orbit" aria-hidden="true" />
          <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00D9FF]/35 bg-[#00D9FF]/10 px-4 py-1 text-xs font-bold tracking-widest text-[#00D9FF] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{settings.eventName}</span>
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
            {t('Open Project & Activity Showcase')}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {t('Bring any original project, model, invention, performance, demonstration, or event-related activity. There are no fixed project categories. Share your idea with our visitors and judges on')}{' '}
            <span className="font-semibold text-white">{formatDate(settings.eventDate)}</span>.
          </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs font-bold text-slate-200 sm:text-sm">
          <Trophy className="h-5 w-5 text-[#FFC928]" />
          <span>{t('Open to Classes 10, 11 & 12')}</span>
          <span className="h-1 w-1 rounded-full bg-[#FFC928]" />
          <span>{t('Teams of 1–3 students')}</span>
          <span className="h-1 w-1 rounded-full bg-[#FFC928]" />
          <span>{t('Any original project or activity')}</span>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Lightbulb, title: 'Any Project Idea', text: 'Science, technology, art, environment, social innovation, or an idea of your own.' },
            { icon: Activity, title: 'Any Activity', text: 'Present a model, prototype, experiment, performance, demo, or interactive activity.' },
            { icon: Users, title: 'Join as a Team', text: 'Participate solo or with up to two classmates from Classes 10, 11, or 12.' },
            { icon: Rocket, title: 'Show and Explain', text: 'Bring what you need to demonstrate your work and explain how it helps or inspires.' },
          ].map(({ icon: Icon, title, text }, index) => (
            <article key={title} className="glass-card glass-card-hover animate-rise-in rounded-3xl p-6" style={{ animationDelay: `${index * 100}ms` }}>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00D9FF]/15 text-[#00D9FF]"><Icon className="h-6 w-6" /></span>
              <h2 className="mt-5 font-display text-xl font-bold text-white">{t(title)}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{t(text)}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 glass-card flex flex-col items-center justify-between gap-6 rounded-3xl p-8 sm:flex-row">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              {t('Have any project or activity to share?')}
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              {t('All ideas and event-related activities are welcome. Team size: 1 to 3 students (Classes 10, 11 & 12). Certificates for all participants & cash prizes for winners.')}
            </p>
          </div>
          <Link
            to="/register"
            className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FFC928] to-[#ffb300] px-6 py-3.5 text-base font-extrabold text-[#080D2B] shadow-lg shadow-[#FFC928]/25 transition hover:scale-[1.03]"
          >
            <Rocket className="h-5 w-5" />
            {t('Register Team Now')}
          </Link>
        </div>
      </div>
    </div>
  );
}
