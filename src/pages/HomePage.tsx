import { ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CertificatesPrizes } from '../components/home/CertificatesPrizes';
import { EligibilitySection } from '../components/home/EligibilitySection';
import { HeroSection } from '../components/home/HeroSection';
import { HighlightsSection } from '../components/home/HighlightsSection';
import { HowToParticipate } from '../components/home/HowToParticipate';
import { InstructionsBoard } from '../components/home/InstructionsBoard';
import { buildWhatsAppUrl, COLLEGE_ASSETS } from '../config/eventConfig';
import { useEventConfig } from '../context/EventContext';
import { useLanguage } from '../context/LanguageContext';

export function HomePage() {
  const { settings } = useEventConfig();
  const { t, formatDate } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `${t('Hello! Our school would like information about')} ${settings.eventName} (${formatDate(settings.eventDate)}).`,
  );

  return (
    <div>
      <HeroSection />
      <section
        aria-label="Project Expo 2K27 poster"
        className="px-2 pb-8 sm:px-6 sm:pb-14 lg:px-8"
      >
        <div className="banner-effect mx-auto w-fit max-w-full overflow-hidden rounded-2xl bg-[#080D2B] shadow-xl shadow-[#00D9FF]/10 sm:rounded-3xl sm:shadow-2xl sm:shadow-[#00D9FF]/15">
          <div className="banner-smoke" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="banner-flash" aria-hidden="true" />
          <img
            src={COLLEGE_ASSETS.projectExpoPoster}
            alt="Project Expo 2K27 official poster"
            className="relative z-10 block h-auto w-auto max-h-[68vh] max-w-full object-contain"
          />
        </div>
      </section>
      <InstructionsBoard />
      <EligibilitySection />
      <HighlightsSection />

      <CertificatesPrizes />
      <HowToParticipate />

      {/* Final CTA Strip */}
      <section className="py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#00D9FF]/35 bg-gradient-to-r from-[#1746D2]/60 via-[#762BDF]/50 to-[#080D2B] p-8 text-center shadow-2xl sm:p-12">
            <h2 className="font-display text-2xl font-bold text-white sm:text-4xl">
              {t('Ready to Present Your Idea at')} {settings.collegeName}?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-200 sm:text-base">
              {t('Register your team of 1 to 3 students from Classes 10, 11, or 12 before')}{' '}
              <span className="font-bold text-[#FFC928]">{formatDate(settings.registrationDeadline)}</span>.
              {' '}{t('Registration is free.')}
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3.5 sm:flex-row">
              <Link
                to="/register"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FFC928] to-[#ffb300] px-7 py-3 text-base font-extrabold text-[#080D2B] shadow-lg shadow-[#FFC928]/25 transition hover:scale-[1.03]"
              >
                {t('Register Your Team Now')}
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-500/20 px-6 py-3 text-base font-bold text-emerald-200 transition hover:bg-emerald-500/30"
              >
                <MessageCircle className="h-5 w-5" />
                {t('Join WhatsApp Help Group')}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
