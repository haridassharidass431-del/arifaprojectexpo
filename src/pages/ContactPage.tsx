import {
  CheckCircle2,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  School,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { FaqSection } from '../components/home/FaqSection';
import {
  buildWhatsAppUrl,
  CAMPUS_CONTACT_NUMBERS,
  COLLEGE_ASSETS,
} from '../config/eventConfig';
import { useEventConfig } from '../context/EventContext';
import { useLanguage } from '../context/LanguageContext';

export function ContactPage() {
  const { settings, categories } = useEventConfig();
  const { t, formatDate } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `${t('Hello! We are contacting from a school regarding')} ${settings.eventName} (${formatDate(settings.eventDate)}) at ${settings.collegeName}.`,
  );

  const handleDownloadInvitationTxt = () => {
    const content = [
      '====================================================================',
      `${t('OFFICIAL SCHOOL INVITATION')} — ${settings.eventName}`,
      `${t('HOSTED BY')}: ${settings.collegeName.toUpperCase()}, ${t('Nagapattinam').toUpperCase()}`,
      '====================================================================',
      '',
      `${t('Tagline')}        : ${t(settings.tagline)}`,
      `${t('Event Date')}     : ${formatDate(settings.eventDate)}`,
      `${t('Venue')}          : ${t(settings.venue)}`,
      `${t('Address')}        : ${t(settings.address)}`,
      `${t('Registration Deadline')} : ${formatDate(settings.registrationDeadline)}`,
      '',
      `${t('ELIGIBILITY & TEAM RULES')}:`,
      `- ${t('Open to School Students in Classes 10th, 11th, and 12th.')}`,
      `- ${t('Participation: Individual (1 student) or Team (maximum 3 students).')}`,
      `- ${t('A teacher mentor is optional; teams may bring one if they wish.')}`,
      `- ${t('All eligible participating students receive Participation Certificates.')}`,
      `- ${t('Cash Prizes & Merit Trophies awarded to winning teams.')}`,
      '',
      `${t('PROPOSED PROJECT CATEGORIES')}:`,
      ...categories.map((c, i) => `  ${i + 1}. ${t(c.name)}`),
      '',
      `${t('SCHOOL COORDINATION & HELPDESK')}:`,
      `- ${t('Phone / WhatsApp')} : ${settings.contactNumber}`,
      `- ${t('Email')}            : ${settings.email}`,
      `- ${t('Official Website')} : ${settings.websiteUrl}`,
      '',
      t('We warmly invite your school teams to participate and showcase their'),
      t('scientific and technological creativity at Arifa Institute of Technology!'),
      '====================================================================',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'AIT-Project-Expo-2027-School-Invitation.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="no-print max-w-3xl">
          <span className="inline-block rounded-full border border-[#00D9FF]/35 bg-[#00D9FF]/10 px-4 py-1 text-xs font-bold tracking-widest text-[#00D9FF] uppercase">
            {t('School Outreach & Helpdesk')}
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
            {t('Contact & School Participation Guide')}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {t('Principals, Science/Computer Teachers, and Students can reach our coordination desk directly or download the official school invitation letter below.')}
          </p>
        </div>

        {/* Contact Cards + Campus Image */}
        <div className="no-print mt-10 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="glass-card rounded-3xl p-6">
              <h2 className="font-display text-xl font-bold text-white">{t('College Contact Details')}</h2>
              <div className="mt-5 space-y-4 text-sm text-slate-200">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]" />
                  <div>
                    <p className="font-semibold text-white">{settings.collegeName}</p>
                    <p className="text-slate-300">{t(settings.address)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#FFC928]" />
                  <div className="flex flex-col gap-1">
                    {CAMPUS_CONTACT_NUMBERS.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, '')}`}
                        className="font-semibold hover:text-[#00D9FF]"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[#00D9FF]" />
                  <a href={`mailto:${settings.email}`} className="font-semibold hover:text-[#00D9FF]">
                    {settings.email}
                  </a>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t('Join WhatsApp Help Group')}
                </a>
                <a
                  href={settings.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  {t('College Site')}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="glass-card overflow-hidden rounded-3xl p-2">
              <img
                src={COLLEGE_ASSETS.campusMain}
                alt={t('Arifa Institute of Technology Block-1 Campus')}
                className="h-48 w-full rounded-2xl object-cover"
              />
            </div>
          </div>

          {/* School Participation Instructions */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1746D2]/40 text-[#00D9FF]">
                <School className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {t('Instructions for Participating Schools')}
                </h2>
                <p className="text-xs text-slate-300">
                  {t('For Principals, Science Teachers, Computer Science Faculty & Student Coordinators')}
                </p>
              </div>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-slate-200">
              {[
                'Nominate interested students from Classes 10th, 11th, and 12th (individual or teams up to 3 members).',
                'Multiple teams from the same school are welcome across any of the proposed categories.',
                'A teacher mentor is optional; teams may bring one if they wish.',
                'Ensure each team saves or prints their Registration Receipt containing their unique Registration ID.',
                'Students must carry their School ID card and Registration Receipt when reporting at campus on 21 January 2027.',
                'All eligible participating students will receive official Participation Certificates, and top teams win Cash Prizes.',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                  <span>{t(line)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-6">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#1746D2] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
              >
                <Printer className="h-4 w-4" />
                {t('Print Official School Invitation Letter')}
              </button>
              <button
                type="button"
                onClick={handleDownloadInvitationTxt}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Download className="h-4 w-4" />
                {t('Download Invitation Summary (.txt)')}
              </button>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FFC928] px-5 py-3 text-sm font-extrabold text-[#080D2B] transition hover:bg-[#ffd54f]"
              >
                {t('Register School Team')}
              </Link>
            </div>
          </div>
        </div>

        {/* Printable School Invitation Circular */}
        <section className="mt-12">
          <div className="print-card glass-card rounded-3xl p-6 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-white/15 pb-6 sm:flex-row sm:items-center">
              <div className="rounded-xl bg-white p-2 shadow">
                <img
                  src={COLLEGE_ASSETS.officialLogo}
                  alt={settings.collegeName}
                  className="h-12 w-auto object-contain"
                />
              </div>
              <div className="text-left sm:text-right">
                <p className="font-mono text-xs font-bold tracking-wider text-[#00D9FF] uppercase">
                  {t('Official School Invitation Circular')}
                </p>
                <h2 className="font-display text-2xl font-bold text-white">{settings.eventName}</h2>
                <p className="text-xs text-slate-300">
                  {formatDate(settings.eventDate)} • {settings.collegeName}, {t('Nagapattinam')}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-200">
              <p className="font-semibold">
                {t('To: The Principal / Headmaster & Faculty Coordinators,')}
              </p>
              <p>
                {t('Greetings from')}{' '}<strong className="text-white">{settings.collegeName}</strong>,
                {t('Esanoor')}, {t('Nagapattinam')}! {t('We are delighted to invite your school’s bright young innovators from')}{' '}
                <strong className="text-white">{t('Classes 10th, 11th, and 12th')}</strong>{' '}
                {t('to participate in')}{' '}<strong className="text-[#00D9FF]">{settings.eventName}</strong>{' '}
                ({t(settings.tagline)}) {t('scheduled for')}{' '}
                <strong className="text-[#FFC928]">{formatDate(settings.eventDate)}</strong> at our campus.
              </p>
              <div className="grid gap-4 rounded-2xl border border-white/15 bg-white/5 p-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#00D9FF] uppercase">
                    {t('Key Participation Details')}
                  </p>
                  <ul className="mt-2 space-y-1 text-xs sm:text-sm">
                    <li>• {t('Eligible Classes')}: {t('10, 11 & 12')}</li>
                    <li>• {t('Team Size')}: {t('Individual (1) or Team up to 3 Students')}</li>
                    <li>• {t('Certificates')}: {t('All eligible participating students')}</li>
                    <li>• {t('Awards')}: {t('Cash Prizes for Winning Teams')}</li>
                    <li>• {t('Registration Deadline')}: {formatDate(settings.registrationDeadline)}</li>
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#FFC928] uppercase">
                    {t('Proposed Categories')}
                  </p>
                  <ul className="mt-2 space-y-1 text-xs sm:text-sm">
                    {categories.map((cat) => (
                      <li key={cat.id}>• {t(cat.name)}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="text-xs text-slate-300">
                {t('Campus Venue')}: {t(settings.address)} | {t('Contact')}:{' '}
                {CAMPUS_CONTACT_NUMBERS.join(' / ')} | {t('Email')}:{' '}
                {settings.email}
              </p>
            </div>
          </div>
        </section>

        <div className="no-print">
          <FaqSection />
        </div>
      </div>
    </div>
  );
}
