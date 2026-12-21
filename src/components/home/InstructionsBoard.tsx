import { ArrowRight, Check, ChevronDown, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildWhatsAppUrl } from '../../config/eventConfig';
import { useEventConfig } from '../../context/EventContext';
import { useLanguage } from '../../context/LanguageContext';

export function InstructionsBoard() {
  const { settings } = useEventConfig();
  const { t, formatDate } = useLanguage();
  const helpLink = buildWhatsAppUrl(
    settings.whatsappNumber,
    `${t('Hello, I need help with registration for')} ${settings.eventName}.`,
  );
  const instructions = [
    'Fill in your team and project details.',
    'Add 1–3 students and choose a team leader.',
    'Submit once. Save your receipt and Registration ID.',
    'Bring your project, school IDs, and receipt on event day.',
  ];
  const rules = [
    'Open to students in Classes 10, 11, and 12.',
    'Teams have 1–3 students from the same school.',
    'Bring a working project or prototype.',
    'A teacher or school mentor is optional; you may bring one if you wish.',
  ];

  return (
    <section className="px-4 py-7 sm:px-6 sm:py-12 lg:px-8" aria-labelledby="instructions-title">
      <div className="animate-rise-in mx-auto max-w-7xl overflow-hidden rounded-3xl border-2 border-[#FFC928]/70 bg-gradient-to-br from-[#14265f] via-[#101942] to-[#25134a] shadow-2xl shadow-[#00D9FF]/10 sm:rounded-[2rem]">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <div className="p-5 sm:p-9 lg:p-11">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#FFC928]">{t('Four easy steps')}</p>
            <h2 id="instructions-title" className="mt-2 font-display text-2xl font-black text-white sm:text-4xl">{t('How to Join')}</h2>
            <p className="mt-2 text-sm text-slate-300">{t('Join PROJECT EXPO 2K27 with your school team.')}</p>
            <ol className="mt-5 grid gap-2.5 sm:mt-7 sm:grid-cols-2 sm:gap-4">
              {instructions.map((text, index) => (
                <li key={text} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#00D9FF]/15 font-mono font-bold text-[#00D9FF]">{index + 1}</span>
                  <span className="text-sm leading-snug text-slate-100">{t(text)}</span>
                </li>
              ))}
            </ol>
            <div className="mt-5 flex flex-col gap-3 sm:mt-7 sm:flex-row">
              <Link to="/register" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-5 text-sm font-extrabold text-[#080D2B] hover:bg-amber-300">
                {t('Register Your Team')} <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={helpLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-4 text-sm font-bold text-emerald-200 hover:bg-emerald-500/20">
                <MessageCircle className="h-4 w-4" /> {t('Join WhatsApp Help Group')}
              </a>
            </div>
          </div>
          <aside className="border-t border-white/10 bg-black/15 p-5 sm:p-9 lg:border-t-0 lg:border-l lg:p-11">
            <details className="group">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 font-display text-xl font-bold text-white [&::-webkit-details-marker]:hidden">
                <span>{t('Team Rules')}</span><ChevronDown className="h-5 w-5 shrink-0 text-[#FFC928] transition-transform group-open:rotate-180" />
              </summary>
              <ul className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
                {rules.map((rule) => (
                  <li key={rule} className="flex gap-3 text-sm leading-relaxed text-slate-200">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#FFC928]" /> {t(rule)}
                  </li>
                ))}
              </ul>
            </details>
            <div className="mt-4 rounded-2xl border border-[#00D9FF]/25 bg-[#00D9FF]/10 p-3.5 text-sm text-slate-100 sm:mt-7 sm:p-4">
              <strong className="text-[#00D9FF]">{t('Event date:')}</strong> {formatDate(settings.eventDate)}<br />
              <strong className="text-[#00D9FF]">{t('Registration Deadline:')}</strong> {formatDate(settings.registrationDeadline)}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
