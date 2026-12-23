import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FaqSection } from '../components/home/FaqSection';
import {
  buildWhatsAppUrl,
  CAMPUS_CONTACT_NUMBERS,
  COLLEGE_ASSETS,
} from '../config/eventConfig';
import { useEventConfig } from '../context/EventContext';
import { useLanguage } from '../context/LanguageContext';

export function ContactPage() {
  const { settings } = useEventConfig();
  const { t, formatDate } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `${t('Hello! We are contacting from a school regarding')} ${settings.eventName} (${formatDate(settings.eventDate)}) at ${settings.collegeName}.`,
  );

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

        </div>

        <div className="no-print">
          <FaqSection />
        </div>
      </div>
    </div>
  );
}
