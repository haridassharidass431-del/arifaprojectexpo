import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildWhatsAppUrl, COLLEGE_ASSETS } from '../../config/eventConfig';
import { useEventConfig } from '../../context/EventContext';
import { useLanguage } from '../../context/LanguageContext';

export function Footer() {
  const { settings } = useEventConfig();
  const { t, formatDate } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `${t('Hello! We have a query regarding')} ${settings.eventName} (${settings.collegeName}).`,
  );

  return (
    <footer className="no-print relative z-10 border-t border-white/10 bg-[#05081d]/90 pt-14 pb-8 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="inline-block overflow-hidden rounded-full bg-white shadow-lg">
              <img
                src={COLLEGE_ASSETS.officialLogo}
                alt={t('Official college logo')}
                className="h-16 w-16 rounded-full object-cover sm:h-20 sm:w-20"
              />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-white">
              {settings.eventName} — {settings.collegeName}
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
              {t('Empowering Class 10, 11, and 12 school innovators across Tamil Nadu & Puducherry to showcase real-world science, AI, robotics, IoT, software, and engineering solutions.')}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/20 px-4 py-2.5 text-sm font-semibold text-emerald-300 ring-1 ring-emerald-400/35 transition hover:bg-emerald-500/30"
              >
                <MessageCircle className="h-4 w-4" />
                {t('Join WhatsApp Help Group')}
              </a>
              <a
                href={settings.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white/8 px-4 py-2.5 text-sm font-semibold text-slate-200 ring-1 ring-white/15 transition hover:bg-white/15"
              >
                {t('Official College Website')}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold tracking-wider text-[#00D9FF] uppercase">
              {t('Quick Navigation')}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/" className="transition hover:text-[#00D9FF]">
                  {t('Home & Event Overview')}
                </Link>
              </li>
              <li>
                <Link to="/events" className="transition hover:text-[#00D9FF]">
                  {t('Event Categories & Guidelines')}
                </Link>
              </li>
              <li>
                <Link to="/register" className="font-semibold text-[#FFC928] transition hover:underline">
                  {t('Team Registration Portal')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-[#00D9FF]">
                  {t('School Outreach & Invitation')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold tracking-wider text-[#00D9FF] uppercase">
              {t('Campus & Contact')}
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                <span>{t(settings.address)}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FFC928]" />
                <a href={`tel:${settings.contactNumber.replace(/\s+/g, '')}`} className="hover:text-white">
                  {settings.contactNumber}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#00D9FF]" />
                <a href={`mailto:${settings.email}`} className="hover:text-white">
                  {settings.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © 2026–2027 {settings.collegeName}, {t('Nagapattinam')}, {t('Tamil Nadu')}. {t('Official Event:')} {settings.eventName}.
          </p>
          <p className="font-mono text-[11px] text-[#00D9FF]/80">
            {t(settings.tagline)} • {formatDate(settings.eventDate)}
          </p>
        </div>
      </div>
    </footer>
  );
}
