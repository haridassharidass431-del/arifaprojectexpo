import { GraduationCap, School, UserCheck, Users } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const ELIGIBILITY_ITEMS = [
  {
    icon: GraduationCap,
    title: 'Classes 10th, 11th & 12th',
    desc: 'Open strictly to bonafide school students currently studying in Class 10, 11, or 12 from State Board, CBSE, ICSE, or Matriculation schools.',
    accent: 'text-[#00D9FF] bg-[#00D9FF]/15',
  },
  {
    icon: Users,
    title: 'Individual or Team (Max 3)',
    desc: 'Participate solo (1 student) or collaborate in a team of 2 or 3 students from your school. Every team appoints one Team Leader.',
    accent: 'text-[#FFC928] bg-[#FFC928]/15',
  },
  {
    icon: School,
    title: 'Optional Teacher / Mentor',
    desc: 'A teacher or mentor is not required. Teams may bring one if they wish.',
    accent: 'text-[#00D9FF] bg-[#1746D2]/30',
  },
  {
    icon: UserCheck,
    title: 'Working Prototype or Demo',
    desc: 'Bring a working hardware model, live software/AI application, scientific experiment, or engineering prototype ready for live judging.',
    accent: 'text-purple-300 bg-[#762BDF]/30',
  },
];

export function EligibilitySection() {
  const { t } = useLanguage();

  return (
    <section className="relative py-16 sm:py-20" id="who-can-participate">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#00D9FF]/30 bg-[#00D9FF]/10 px-4 py-1 text-xs font-bold tracking-widest text-[#00D9FF] uppercase">
            {t('Eligibility & Rules')}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            {t('Who Can Participate?')}
          </h2>
          <p className="mt-3 text-base text-slate-300">
            {t('Designed exclusively to inspire young school innovators across Nagapattinam and neighboring districts.')}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ELIGIBILITY_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="glass-card glass-card-hover rounded-3xl p-6">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${item.accent}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{t(item.title)}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{t(item.desc)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
