import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildWhatsAppUrl } from '../../config/eventConfig';
import { useEventConfig } from '../../context/EventContext';

export function InstructionsBoard() {
  const { settings } = useEventConfig();
  const helpLink = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello, I need help with ${settings.eventName} registration.`,
  );

  const instructions = [
    'Open the registration form and enter your team, project, and student details.',
    'Choose one team leader. You can register alone or with up to two teammates.',
    'Submit once and save the confirmation receipt and Registration ID.',
    'Bring your project, school ID cards, and receipt to the campus on event day.',
  ];
  const rules = [
    'Students in Classes 10, 11, or 12 may participate.',
    'A team can have 1–3 students; team members should be from the same school.',
    'Provide a working project or prototype for the judges to review.',
    'A teacher or school mentor must be listed for coordination.',
  ];

  return (
    <section className="px-4 py-8 sm:px-6 sm:py-12 lg:px-8" aria-labelledby="instructions-title">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border-2 border-[#FFC928]/70 bg-gradient-to-br from-[#14265f] via-[#101942] to-[#25134a] shadow-2xl shadow-[#00D9FF]/10">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <div className="p-6 sm:p-9 lg:p-11">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[#FFC928]">Read before you register</p>
            <h2 id="instructions-title" className="mt-2 font-display text-3xl font-black text-white sm:text-4xl">Registration Instructions</h2>
            <p className="mt-2 text-slate-300">Four simple steps to join {settings.eventName}.</p>
            <ol className="mt-7 grid gap-4 sm:grid-cols-2">
              {instructions.map((text, index) => (
                <li key={text} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#00D9FF]/15 font-mono font-bold text-[#00D9FF]">{index + 1}</span>
                  <span className="text-sm leading-relaxed text-slate-100">{text}</span>
                </li>
              ))}
            </ol>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link to="/register" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-6 font-extrabold text-[#080D2B] hover:bg-amber-300">
                Start Simple Registration <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={helpLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-5 font-bold text-emerald-200 hover:bg-emerald-500/20">
                <MessageCircle className="h-4 w-4" /> WhatsApp: 7339635485
              </a>
            </div>
          </div>
          <aside className="border-t border-white/10 bg-black/15 p-6 sm:p-9 lg:border-t-0 lg:border-l lg:p-11">
            <h3 className="font-display text-2xl font-bold text-white">Event Rules</h3>
            <ul className="mt-5 space-y-4">
              {rules.map((rule) => (
                <li key={rule} className="flex gap-3 text-sm leading-relaxed text-slate-200">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#FFC928]" /> {rule}
                </li>
              ))}
            </ul>
            <div className="mt-7 rounded-2xl border border-[#00D9FF]/25 bg-[#00D9FF]/10 p-4 text-sm text-slate-100">
              <strong className="text-[#00D9FF]">Event date:</strong> {settings.eventDate}<br />
              <strong className="text-[#00D9FF]">Registration closes:</strong> {settings.registrationDeadline}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
