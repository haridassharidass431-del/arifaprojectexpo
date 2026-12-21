import { Calendar, CheckCircle2, MapPin, MessageCircle, Printer, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { buildWhatsAppUrl, COLLEGE_ASSETS } from '../../config/eventConfig';
import { useEventConfig } from '../../context/EventContext';
import { useLanguage } from '../../context/LanguageContext';
import type { RegistrationSubmissionResult } from '../../types/expo';

interface RegistrationReceiptProps {
  result: RegistrationSubmissionResult;
  onRegisterAnother: () => void;
}

export function RegistrationReceipt({ result, onRegisterAnother }: RegistrationReceiptProps) {
  const { settings } = useEventConfig();
  const { language, t, formatDate } = useLanguage();

  const whatsappHelpUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `${t('Hello! Our team')} "${result.teamName}" (${result.registrationId}) ${t('just registered for')} ${settings.eventName}.`,
  );

  return (
    <div className="mx-auto max-w-4xl">
      <div className="winner-banner animate-winner-reveal relative isolate mb-5 overflow-hidden rounded-3xl border border-[#FFC928]/50 p-5 text-center shadow-xl shadow-[#FFC928]/10 sm:mb-6 sm:p-8">
        <div className="winner-confetti" aria-hidden="true">
          {Array.from({ length: 16 }, (_, index) => <span key={index} />)}
        </div>
        <Trophy className="winner-trophy mx-auto h-11 w-11 text-[#FFC928] sm:h-14 sm:w-14" aria-hidden="true" />
        <div className="relative z-10 mt-2 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.18em] text-[#FFC928]">
          <Sparkles className="h-4 w-4" aria-hidden="true" /> {t('Team Registered!')}
        </div>
        <h1 className="relative z-10 mt-1 font-display text-2xl font-black text-white sm:text-4xl">{t("You're in!")}</h1>
        <p className="relative z-10 mx-auto mt-1 max-w-lg text-sm text-slate-200 sm:text-base">{t('Good luck, future innovators. Get ready to show your project!')}</p>
      </div>
      <div className="no-print mb-6 flex items-center gap-3 rounded-2xl border border-emerald-400/40 bg-emerald-500/15 p-4 text-emerald-200">
        <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-400" />
        <div>
          <p className="font-display text-base font-bold text-white">
            {t('Registration Confirmed & Recorded!')}
          </p>
          <p className="text-xs text-emerald-100 sm:text-sm">
            {t('Please print or save this receipt and bring it along with School ID cards on')}{' '}
            {formatDate(settings.eventDate)}.
          </p>
        </div>
      </div>

      <div className="no-print mb-6 flex flex-col gap-4 rounded-2xl border border-[#FFC928]/30 bg-[#FFC928]/[0.07] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-widest text-[#FFC928] uppercase">
            {t('Registration Token Number')}
          </p>
          <p className="break-all font-mono text-lg font-bold text-white">{result.tokenNumber}</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#1746D2] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
          >
            <Printer className="h-4 w-4" />
            {t('Print Registration Receipt')}
          </button>

          <a
            href={whatsappHelpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400"
          >
            <MessageCircle className="h-4 w-4" />
            {t('Join WhatsApp Help Group')}
          </a>

          <button
            type="button"
            onClick={onRegisterAnother}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <RotateCcw className="h-4 w-4" />
            {t('Register Another Team')}
          </button>
        </div>
      </div>

      {/* Printable Confirmation Receipt */}
      <div className="print-card glass-card rounded-3xl p-6 sm:p-10">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-white/15 pb-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white p-2 shadow">
              <img
                src={COLLEGE_ASSETS.officialLogo}
                alt={settings.collegeName}
                className="h-11 w-auto object-contain"
              />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-[#00D9FF]">{settings.eventName}</p>
              <p className="text-xs text-slate-300">{settings.collegeName}, {t('Nagapattinam')}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#FFC928]/45 bg-[#FFC928]/15 px-4 py-2.5 text-left sm:text-right">
            <p className="text-[10px] font-bold tracking-widest text-[#FFC928] uppercase">
              {t('Registration Token Number')}
            </p>
            <p className="font-mono text-xl font-bold text-white">{result.tokenNumber}</p>
          </div>
        </div>

        {/* Event Date & Venue Banner */}
        <div className="mt-6 grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 sm:grid-cols-2">
          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 shrink-0 text-[#00D9FF]" />
            <div>
              <p className="text-[11px] font-semibold text-slate-400 uppercase">{t('Event Date')}</p>
              <p className="font-display text-sm font-bold text-white">{formatDate(settings.eventDate)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 shrink-0 text-[#FFC928]" />
            <div>
              <p className="text-[11px] font-semibold text-slate-400 uppercase">{t('Venue')}</p>
              <p className="font-display text-sm font-bold text-white">{t(settings.venue)}</p>
            </div>
          </div>
        </div>

        {/* Team & Project Details */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs font-bold tracking-wider text-[#00D9FF] uppercase">
              {t('Team & Project Information')}
            </p>
            <dl className="mt-3 space-y-2 text-sm">
              <div>
                <dt className="text-xs text-slate-400">{t('Team Name')}</dt>
                <dd className="font-semibold text-white">{result.teamName}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">{t('Project Title')}</dt>
                <dd className="font-semibold text-white">{result.projectTitle}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">{t('Category')}</dt>
                <dd className="font-semibold text-[#FFC928]">{t(result.category)}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">{t('Registration Status')}</dt>
                <dd className="inline-block rounded-full bg-[#00D9FF]/20 px-2.5 py-0.5 text-xs font-bold text-[#00D9FF]">
                  {t('Successful')}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs font-bold tracking-wider text-[#00D9FF] uppercase">
              {t('School & Optional Mentor Information')}
            </p>
            <dl className="mt-3 space-y-2 text-sm">
              <div>
                <dt className="text-xs text-slate-400">{t('Primary School')}</dt>
                <dd className="font-semibold text-white">{result.schoolName}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">{t('District')}</dt>
                <dd className="font-semibold text-white">{t(result.district)}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">{t('Team Leader')}</dt>
                <dd className="font-semibold text-white">{result.teamLeader}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">{t('Teacher Mentor')}</dt>
                <dd className="font-semibold text-white">
                  {result.teacherName || t('Not provided')}
                  {result.teacherPhone ? ` (${result.teacherPhone})` : ''}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Team Members Table */}
        <div className="mt-6">
          <p className="mb-2 text-xs font-bold tracking-wider text-[#00D9FF] uppercase">
            {t('Registered Team Members')} ({result.memberCount})
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/15">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/10 text-xs text-slate-200 uppercase">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">{t('Student Name')}</th>
                  <th className="px-4 py-3">{t('Class')}</th>
                  <th className="px-4 py-3">{t('School')}</th>
                  <th className="px-4 py-3">{t('Phone')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {result.members.map((member, idx) => (
                  <tr key={`${member.phone}-${idx}`}>
                    <td className="px-4 py-3 font-mono text-xs">{idx + 1}</td>
                    <td className="px-4 py-3 font-semibold">{member.fullName}</td>
                    <td className="px-4 py-3">{t('Class')} {member.studentClass}</td>
                    <td className="px-4 py-3">{member.schoolName}</td>
                    <td className="px-4 py-3 font-mono text-xs">{member.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-5 text-xs text-slate-400">
          {t('Submitted on:')} {new Date(result.submissionDate).toLocaleString(language === 'ta' ? 'ta-IN' : 'en-IN')} • {t('Address')}:{' '}
          {t(settings.address)}
        </p>
      </div>
    </div>
  );
}
