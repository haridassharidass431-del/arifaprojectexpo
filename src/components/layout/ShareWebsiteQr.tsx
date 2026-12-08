import { Download, QrCode, X } from 'lucide-react';
import QRCode from 'qrcode';
import { useState } from 'react';
import { PUBLIC_SITE_URL } from '../../config/eventConfig';
import { useLanguage } from '../../context/LanguageContext';

function getShareTarget(): { url: string; warning: string | null } {
  let url = `${window.location.origin}/`;
  let warning: string | null = null;

  if (PUBLIC_SITE_URL) {
    try {
      const configuredUrl = new URL(PUBLIC_SITE_URL);
      if (configuredUrl.protocol === 'https:' || configuredUrl.protocol === 'http:') {
        configuredUrl.search = '';
        configuredUrl.hash = '';
        url = configuredUrl.href.endsWith('/') ? configuredUrl.href : `${configuredUrl.href}/`;
      } else {
        warning = 'The public site URL is invalid, so this QR uses the current page address.';
      }
    } catch {
      warning = 'The public site URL is invalid, so this QR uses the current page address.';
    }
  }

  if (['localhost', '127.0.0.1', '::1'].includes(new URL(url).hostname)) {
    warning = 'This preview address only works on this computer. Set VITE_PUBLIC_SITE_URL to your live website before sharing.';
  }

  return { url, warning };
}

export function ShareWebsiteQr() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [shareUrl, setShareUrl] = useState('');
  const [warning, setWarning] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const openQr = async () => {
    const target = getShareTarget();
    setShareUrl(target.url);
    setWarning(target.warning);
    setQrDataUrl(null);
    setError(null);
    setIsOpen(true);

    try {
      const dataUrl = await QRCode.toDataURL(target.url, {
        width: 360,
        margin: 2,
        color: { dark: '#080D2B', light: '#FFFFFF' },
      });
      setQrDataUrl(dataUrl);
    } catch (generationError) {
      setError(
        generationError instanceof Error
          ? `${t('Could not generate the QR code:')} ${generationError.message}`
          : t('Could not generate the QR code.'),
      );
    }
  };

  const downloadQr = () => {
    if (!qrDataUrl) return;
    const downloadLink = document.createElement('a');
    downloadLink.href = qrDataUrl;
    downloadLink.download = 'arifa-project-expo-2k27-website-qr.png';
    downloadLink.click();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => void openQr()}
        className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-6 py-3.5 text-base font-bold text-white backdrop-blur-md transition hover:border-[#00D9FF] hover:bg-white/10 active:scale-[0.98]"
      >
        <QrCode className="h-5 w-5 text-[#00D9FF]" />
        <span>{t('Share Website QR')}</span>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#030617]/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-qr-title"
        >
          <div className="relative w-full max-w-sm rounded-3xl border border-[#00D9FF]/35 bg-[#080D2B] p-6 text-center shadow-2xl shadow-black/50">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={t('Close QR code dialog')}
              className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <QrCode className="mx-auto h-8 w-8 text-[#00D9FF]" />
            <h2 id="share-qr-title" className="mt-3 font-display text-xl font-bold text-white">
              {t('Share Arifa Project Expo')}
            </h2>
            <p className="mt-1 text-sm text-slate-300">{t('Scan this code to open the website.')}</p>

            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={t('QR code for the Arifa Project Expo website')}
                className="mx-auto mt-5 h-56 w-56 rounded-2xl bg-white p-2"
              />
            ) : error ? (
              <p role="alert" className="mt-5 rounded-xl bg-rose-500/10 p-4 text-sm text-rose-200">
                {error}
              </p>
            ) : (
              <p className="mt-5 text-sm text-slate-300">{t('Generating QR code…')}</p>
            )}

            <p className="mt-3 break-all rounded-xl bg-white/5 px-3 py-2 text-xs text-slate-300">
              {shareUrl}
            </p>
            {warning && <p className="mt-2 text-xs leading-relaxed text-amber-200">{t(warning)}</p>}

            <button
              type="button"
              onClick={downloadQr}
              disabled={!qrDataUrl}
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#1746D2] px-4 py-2.5 text-sm font-bold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              {t('Download QR Image')}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
