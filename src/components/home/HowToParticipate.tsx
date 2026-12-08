import { ClipboardList, FileCheck2, Rocket, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

const STEPS = [
  {
    step: '01',
    icon: Users,
    title: 'Form Your Team (1–3 Students)',
    desc: 'Team up with classmates from Class 10, 11, or 12. A teacher mentor is optional.',
  },
  {
    step: '02',
    icon: ClipboardList,
    title: 'Bring Any Idea or Activity',
    desc: 'Any original project, model, demo, performance, or event-related activity is welcome; there are no fixed tracks.',
  },
  {
    step: '03',
    icon: FileCheck2,
    title: 'Submit Online & Print Receipt',
    desc: 'Complete the Team Registration Portal to get your unique Registration ID and printable confirmation slip.',
  },
  {
    step: '04',
    icon: Rocket,
    title: 'Showcase on 21 January 2027',
    desc: 'Arrive at Arifa Institute of Technology Campus with your project, school ID card, and registration receipt.',
  },
];

export function HowToParticipate() {
  const { t } = useLanguage();

  return (
    <section className="relative py-16 sm:py-20" id="how-to-participate">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full border border-[#00D9FF]/30 bg-[#00D9FF]/10 px-4 py-1 text-xs font-bold tracking-widest text-[#00D9FF] uppercase">
              {t('Simple 4-Step Journey')}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              {t('How to Participate')}
            </h2>
          </div>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FFC928] to-[#ffb300] px-5 py-3 text-sm font-extrabold text-[#080D2B] shadow-lg shadow-[#FFC928]/25 transition hover:scale-[1.02]"
          >
            {t('Start Registration')}
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="glass-card glass-card-hover relative rounded-3xl p-6">
                <span className="font-mono text-3xl font-bold text-[#00D9FF]/25">{item.step}</span>
                <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1746D2] to-[#762BDF] text-white shadow-md">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{t(item.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{t(item.desc)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
