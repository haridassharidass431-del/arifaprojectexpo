import { Cpu, Lightbulb, Presentation, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { COLLEGE_ASSETS } from '../../config/eventConfig';
import { useLanguage } from '../../context/LanguageContext';

const HIGHLIGHTS = [
  {
    icon: Lightbulb,
    title: '6 Proposed Tech & Science Tracks',
    desc: 'From Science Models and Robotics to AI/ML, IoT, Web Apps, and Innovative Engineering.',
  },
  {
    icon: Presentation,
    title: 'Live Demo & Jury Interaction',
    desc: 'Present directly to engineering faculty, AIIC mentors, and industry innovation reviewers.',
  },
  {
    icon: Cpu,
    title: 'Explore AIT Campus & AIIC Labs',
    desc: 'Experience the Arifa Innovation & Incubation Council (AIIC) and engineering laboratories.',
  },
  {
    icon: Zap,
    title: 'Instant Digital Registration Receipt',
    desc: 'Get a unique Team Registration ID immediately upon submission with printable pass.',
  },
  {
    icon: ShieldCheck,
    title: 'Dedicated Stall & Power Support',
    desc: 'Each approved team receives an exhibition desk, team badge, and standard power access.',
  },
  {
    icon: Sparkles,
    title: 'Zero Registration Barriers',
    desc: 'Simple online registration for schools and students with teacher verification.',
  },
];

export function HighlightsSection() {
  const { t } = useLanguage();

  return (
    <section className="relative py-16 sm:py-20" id="highlights">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full border border-[#762BDF]/45 bg-[#762BDF]/20 px-4 py-1 text-xs font-bold tracking-widest text-purple-200 uppercase">
              {t('Event Highlights')}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              {t('Built for Young Creators to Shine on a Real Engineering Stage')}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {t('At Arifa Institute of Technology, students step beyond textbooks into live prototyping, technical feedback, and state-of-the-art campus incubation spaces.')}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="glass-card rounded-2xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1746D2]/40 text-[#00D9FF]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-display text-sm font-bold text-white">{t(item.title)}</h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{t(item.desc)}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="glass-card overflow-hidden rounded-3xl p-2 sm:col-span-2">
              <img
                src={COLLEGE_ASSETS.campusAiic}
                alt={t('Arifa Innovation and Incubation Council Workspace')}
                className="h-56 w-full rounded-2xl object-cover sm:h-64"
              />
              <div className="px-3 py-2.5">
                <p className="font-display text-sm font-bold text-[#00D9FF]">
                  {t('Arifa Innovation & Incubation Council (AIIC)')}
                </p>
                <p className="text-xs text-slate-300">
                  {t('Dedicated collaborative studio & innovation ecosystem on campus')}
                </p>
              </div>
            </div>

            <div className="glass-card overflow-hidden rounded-3xl p-2">
              <img
                src={COLLEGE_ASSETS.campusEvents}
                alt={t('Arifa Institute of Technology Campus Cultural and Technical Events')}
                className="h-44 w-full rounded-2xl object-cover"
              />
              <div className="px-3 py-2">
                <p className="font-display text-xs font-bold text-white">{t('Vibrant Campus Stage')}</p>
                <p className="text-[11px] text-slate-300">{t('Awards, student recognition & showcases')}</p>
              </div>
            </div>

            <div className="glass-card overflow-hidden rounded-3xl p-2">
              <img
                src={COLLEGE_ASSETS.campusMain}
                alt={t('Arifa Institute of Technology Block 1')}
                className="h-44 w-full rounded-2xl object-cover"
              />
              <div className="px-3 py-2">
                <p className="font-display text-xs font-bold text-white">{t('Block-1 Main Arena')}</p>
                <p className="text-[11px] text-slate-300">                {t('Esanoor')}, {t('Nagapattinam')} {t('Campus')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
