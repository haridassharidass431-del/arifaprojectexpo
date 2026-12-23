import { MessageCircle } from 'lucide-react';
import { WHATSAPP_HELP_GROUP_URL } from '../../config/eventConfig';
import { useLanguage } from '../../context/LanguageContext';

export function WhatsAppGroupLink() {
  const { t } = useLanguage();

  return (
    <a
      href={WHATSAPP_HELP_GROUP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl border border-emerald-400/45 bg-emerald-500/20 px-6 py-3.5 text-base font-bold text-emerald-100 backdrop-blur-md transition hover:border-emerald-300 hover:bg-emerald-500/30 active:scale-[0.98]"
    >
      <MessageCircle className="h-5 w-5" />
      <span>{t('Join WhatsApp Help Group')}</span>
    </a>
  );
}
