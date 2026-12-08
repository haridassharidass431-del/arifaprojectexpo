import { MessageCircle } from 'lucide-react';
import type { ReactNode } from 'react';
import { buildWhatsAppUrl } from '../../config/eventConfig';
import { useEventConfig } from '../../context/EventContext';
import { LanguageProvider, useLanguage } from '../../context/LanguageContext';
import { CursorEffect } from './CursorEffect';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { TouchFeedback } from './TouchFeedback';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <LayoutContent>{children}</LayoutContent>
    </LanguageProvider>
  );
}

function LayoutContent({ children }: { children: ReactNode }) {
  const { settings } = useEventConfig();
  const { t, formatDate } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `${t('Hello! I need help regarding')} ${settings.eventName} (${formatDate(settings.eventDate)}), ${settings.collegeName}.`,
  );

  return (
    <div className="relative isolate flex min-h-screen flex-col bg-[#080D2B] text-white">
      <div className="site-ambient pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <span className="ambient-orb ambient-orb-cyan" />
        <span className="ambient-orb ambient-orb-purple" />
        <span className="ambient-orb ambient-orb-gold" />
      </div>
      <Navbar />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('Chat on WhatsApp with Project Expo Helpdesk')}
        className="no-print fixed right-4 bottom-4 z-40 hidden items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 shadow-xl shadow-emerald-500/30 transition hover:scale-105 hover:bg-emerald-400 sm:inline-flex sm:right-6 sm:bottom-6"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">{t('WhatsApp Help')}</span>
      </a>
      <CursorEffect />
      <TouchFeedback />
    </div>
  );
}
