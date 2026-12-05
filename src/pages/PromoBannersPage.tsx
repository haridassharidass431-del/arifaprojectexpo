import { Award, Calendar, Download, Link2, QrCode, Rocket, Trophy, Users } from 'lucide-react';
import QRCode from 'qrcode';
import { useEffect, useState } from 'react';
import { COLLEGE_ASSETS, PUBLIC_SITE_URL } from '../config/eventConfig';
import { useEventConfig } from '../context/EventContext';

function isValidHttpsUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function PromoBannersPage() {
  const { settings } = useEventConfig();
  const [siteUrlInput, setSiteUrlInput] = useState(PUBLIC_SITE_URL);
  const [activeUrl, setActiveUrl] = useState(
    PUBLIC_SITE_URL && isValidHttpsUrl(PUBLIC_SITE_URL) ? PUBLIC_SITE_URL : '',
  );
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [urlError, setUrlError] = useState<string | null>(null);
  const [exporting, setExporting] = useState<'desktop' | 'mobile' | null>(null);

  useEffect(() => {
    if (!activeUrl) {
      return;
    }
    let cancelled = false;
    const target = `${activeUrl.replace(/\/+$/, '')}/register`;
    void QRCode.toDataURL(target, {
      width: 320,
      margin: 2,
      color: { dark: '#080D2B', light: '#FFFFFF' },
    }).then((url) => {
      if (!cancelled) {
        setQrDataUrl(url);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeUrl]);

  const handleGenerateQr = () => {
    setUrlError(null);
    if (!isValidHttpsUrl(siteUrlInput)) {
      setUrlError('Enter a valid final website URL starting with https:// (e.g., https://your-site.vercel.app).');
      return;
    }
    setActiveUrl(siteUrlInput.trim());
  };

  const handleExportDesktopPng = async () => {
    setExporting('desktop');
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1920;
      canvas.height = 700;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const [logoImg, campusImg, qrImg] = await Promise.all([
        loadImage(COLLEGE_ASSETS.officialLogo),
        loadImage(COLLEGE_ASSETS.campusMain),
        qrDataUrl ? loadImage(qrDataUrl) : Promise.resolve(null),
      ]);

      // Background gradient
      const bg = ctx.createLinearGradient(0, 0, 1920, 700);
      bg.addColorStop(0, '#080D2B');
      bg.addColorStop(0.55, '#12246B');
      bg.addColorStop(1, '#4C1D95');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1920, 700);

      // Campus photo on right with soft blend
      ctx.save();
      ctx.globalAlpha = 0.42;
      const scale = Math.max(950 / campusImg.width, 700 / campusImg.height);
      const cw = campusImg.width * scale;
      const ch = campusImg.height * scale;
      ctx.drawImage(campusImg, 1920 - cw, (700 - ch) / 2, cw, ch);
      ctx.restore();

      const fade = ctx.createLinearGradient(880, 0, 1450, 0);
      fade.addColorStop(0, '#080D2B');
      fade.addColorStop(1, 'rgba(8, 13, 43, 0.25)');
      ctx.fillStyle = fade;
      ctx.fillRect(880, 0, 1040, 700);

      // Logo badge
      drawRoundedRect(ctx, 72, 48, 390, 104, 18);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      const lScale = Math.min(350 / logoImg.width, 82 / logoImg.height);
      ctx.drawImage(
        logoImg,
        72 + (390 - logoImg.width * lScale) / 2,
        48 + (104 - logoImg.height * lScale) / 2,
        logoImg.width * lScale,
        logoImg.height * lScale,
      );

      // Headline & Tagline
      ctx.fillStyle = '#00D9FF';
      ctx.font = 'bold 26px "Space Grotesk", sans-serif';
      ctx.fillText(settings.tagline, 72, 210);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 88px "Space Grotesk", sans-serif';
      ctx.fillText(settings.eventName, 72, 305);

      ctx.fillStyle = '#FFC928';
      ctx.font = 'bold 34px "Space Grotesk", sans-serif';
      ctx.fillText(`${settings.eventDate}  •  ${settings.collegeName}, Nagapattinam`, 72, 365);

      // Feature Pills
      const pills = [
        'Classes 10, 11 & 12',
        'Max 3 Students / Team',
        'Certificates for All',
        'Cash Prizes for Winners',
      ];
      let px = 72;
      ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
      pills.forEach((pill) => {
        const w = ctx.measureText(pill).width + 44;
        drawRoundedRect(ctx, px, 415, w, 54, 14);
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,217,255,0.5)';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(pill, px + 22, 450);
        px += w + 16;
      });

      // Register Now button
      drawRoundedRect(ctx, 72, 520, 340, 82, 18);
      ctx.fillStyle = '#FFC928';
      ctx.fill();
      ctx.fillStyle = '#080D2B';
      ctx.font = 'bold 32px "Space Grotesk", sans-serif';
      ctx.fillText('REGISTER NOW', 124, 572);

      // QR Box on bottom right
      drawRoundedRect(ctx, 1550, 340, 296, 300, 24);
      ctx.fillStyle = 'rgba(8, 13, 43, 0.88)';
      ctx.fill();
      ctx.strokeStyle = '#00D9FF';
      ctx.lineWidth = 3;
      ctx.stroke();

      if (qrImg) {
        ctx.drawImage(qrImg, 1598, 365, 200, 200);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SCAN TO REGISTER', 1698, 608);
        ctx.textAlign = 'left';
      } else {
        ctx.fillStyle = '#00D9FF';
        ctx.font = 'bold 22px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('QR CODE AREA', 1698, 470);
        ctx.fillStyle = '#CBD5E1';
        ctx.font = '18px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Add final site URL', 1698, 505);
        ctx.fillText('to generate QR', 1698, 532);
        ctx.textAlign = 'left';
      }

      const link = document.createElement('a');
      link.download = 'AIT-Project-Expo-2027-Desktop-1920x700.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setExporting(null);
    }
  };

  const handleExportMobilePng = async () => {
    setExporting('mobile');
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1350;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const [logoImg, campusImg, qrImg] = await Promise.all([
        loadImage(COLLEGE_ASSETS.officialLogo),
        loadImage(COLLEGE_ASSETS.campusMain),
        qrDataUrl ? loadImage(qrDataUrl) : Promise.resolve(null),
      ]);

      const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
      bg.addColorStop(0, '#080D2B');
      bg.addColorStop(0.5, '#1746D2');
      bg.addColorStop(1, '#762BDF');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1350);

      // Campus header image
      ctx.save();
      drawRoundedRect(ctx, 54, 180, 972, 340, 28);
      ctx.clip();
      const cScale = Math.max(972 / campusImg.width, 340 / campusImg.height);
      ctx.drawImage(
        campusImg,
        54,
        180 - (campusImg.height * cScale - 340) / 2,
        campusImg.width * cScale,
        campusImg.height * cScale,
      );
      ctx.fillStyle = 'rgba(8, 13, 43, 0.35)';
      ctx.fillRect(54, 180, 972, 340);
      ctx.restore();

      // Logo top pill
      drawRoundedRect(ctx, 54, 48, 420, 106, 20);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      const lScale = Math.min(380 / logoImg.width, 84 / logoImg.height);
      ctx.drawImage(
        logoImg,
        54 + (420 - logoImg.width * lScale) / 2,
        48 + (106 - logoImg.height * lScale) / 2,
        logoImg.width * lScale,
        logoImg.height * lScale,
      );

      // Event Date Badge top right
      drawRoundedRect(ctx, 680, 62, 346, 78, 18);
      ctx.fillStyle = '#FFC928';
      ctx.fill();
      ctx.fillStyle = '#080D2B';
      ctx.font = 'bold 30px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(settings.eventDate.toUpperCase(), 853, 112);

      // Main Title
      ctx.fillStyle = '#00D9FF';
      ctx.font = 'bold 28px "Space Grotesk", sans-serif';
      ctx.fillText(settings.tagline, 540, 590);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 84px "Space Grotesk", sans-serif';
      ctx.fillText(settings.eventName, 540, 680);

      ctx.fillStyle = '#E2E8F0';
      ctx.font = 'bold 28px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`${settings.collegeName}, Nagapattinam`, 540, 735);
      ctx.textAlign = 'left';

      // Info cards
      const boxes = [
        ['ELIGIBLE CLASSES', 'Classes 10, 11 & 12'],
        ['TEAM SIZE', 'Max 3 Students / Team'],
        ['CERTIFICATES', 'For All Participants'],
        ['PRIZES', 'Cash Prizes for Winners'],
      ];
      boxes.forEach(([label, val], idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const bx = 54 + col * 498;
        const by = 785 + row * 124;
        drawRoundedRect(ctx, bx, by, 474, 106, 20);
        ctx.fillStyle = 'rgba(8, 13, 43, 0.72)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(0, 217, 255, 0.45)';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#00D9FF';
        ctx.font = 'bold 18px "Space Grotesk", sans-serif';
        ctx.fillText(label, bx + 24, by + 38);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(val, bx + 24, by + 78);
      });

      // Bottom Register CTA + QR area
      drawRoundedRect(ctx, 54, 1055, 620, 236, 24);
      ctx.fillStyle = 'rgba(8, 13, 43, 0.8)';
      ctx.fill();
      ctx.fillStyle = '#FFC928';
      ctx.font = 'bold 46px "Space Grotesk", sans-serif';
      ctx.fillText('REGISTER NOW!', 90, 1138);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`Venue: ${settings.collegeName}`, 90, 1192);
      ctx.fillStyle = '#00D9FF';
      ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`Helpline: ${settings.contactNumber}`, 90, 1236);

      drawRoundedRect(ctx, 706, 1055, 320, 236, 24);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      if (qrImg) {
        ctx.drawImage(qrImg, 776, 1070, 180, 180);
        ctx.fillStyle = '#080D2B';
        ctx.font = 'bold 20px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SCAN TO REGISTER', 866, 1272);
        ctx.textAlign = 'left';
      } else {
        ctx.fillStyle = '#080D2B';
        ctx.font = 'bold 22px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('QR CODE AREA', 866, 1155);
        ctx.fillStyle = '#475569';
        ctx.font = '18px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Pending final URL', 866, 1190);
        ctx.textAlign = 'left';
      }

      const link = document.createElement('a');
      link.download = 'AIT-Project-Expo-2027-Mobile-1080x1350.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setExporting(null);
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full border border-[#00D9FF]/35 bg-[#00D9FF]/10 px-4 py-1 text-xs font-bold tracking-widest text-[#00D9FF] uppercase">
            Promotional Media Kit
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
            Official Promotional Banners
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Includes exact <span className="font-semibold text-white">1920 × 700</span> Desktop
            Banner and <span className="font-semibold text-white">1080 × 1350</span> Mobile Poster
            featuring the verified AIT logo and campus photo.
          </p>
        </div>

        {/* Deferred QR Generator Control */}
        <div className="glass-card mt-8 rounded-3xl p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <div className="flex-1">
              <label htmlFor="final-site-url" className="block text-xs font-bold text-[#00D9FF] uppercase">
                Final Registration Website URL (for Authentic QR Code)
              </label>
              <p className="mt-1 text-xs text-slate-300">
                No fake QR code is generated before deployment. Paste your live Vercel URL (or set{' '}
                <code>VITE_PUBLIC_SITE_URL</code>) to generate the real QR code for <code>/register</code>.
              </p>
              <div className="relative mt-2.5">
                <Link2 className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                <input
                  id="final-site-url"
                  type="url"
                  value={siteUrlInput}
                  onChange={(e) => setSiteUrlInput(e.target.value)}
                  placeholder="https://project-expo-2027.vercel.app"
                  className="w-full rounded-xl border border-white/15 bg-[#080D2B]/80 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#00D9FF]"
                />
              </div>
              {urlError && <p className="mt-1.5 text-xs text-rose-300">{urlError}</p>}
            </div>

            <button
              type="button"
              onClick={handleGenerateQr}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#1746D2] px-5 py-2.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
            >
              <QrCode className="h-4 w-4" />
              Generate Live QR Code
            </button>
          </div>
        </div>

        {/* 1. Desktop Banner (1920 x 700 aspect) */}
        <section className="mt-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                1. Desktop Promotional Banner (1920 × 700)
              </h2>
              <p className="text-xs text-slate-300">Ideal for website hero embeds, LED displays, and school portals</p>
            </div>
            <button
              type="button"
              disabled={exporting === 'desktop'}
              onClick={() => void handleExportDesktopPng()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FFC928] px-4 py-2.5 text-xs font-extrabold text-[#080D2B] shadow-lg transition hover:bg-[#ffd54f] disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              {exporting === 'desktop' ? 'Rendering 1920×700 PNG...' : 'Download 1920×700 PNG'}
            </button>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#00D9FF]/35 bg-gradient-to-r from-[#080D2B] via-[#1746D2]/60 to-[#762BDF]/70 shadow-2xl">
            <div className="relative grid min-h-[300px] items-center gap-6 p-6 sm:p-10 lg:aspect-[1920/700] lg:grid-cols-12">
              <img
                src={COLLEGE_ASSETS.campusMain}
                alt="AIT Campus Background"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-luminosity"
              />
              <div className="relative z-10 space-y-4 lg:col-span-8">
                <div className="inline-block rounded-xl bg-white px-3 py-1.5 shadow-md">
                  <img
                    src={COLLEGE_ASSETS.officialLogo}
                    alt={settings.collegeName}
                    className="h-10 w-auto object-contain sm:h-12"
                  />
                </div>
                <p className="font-display text-xs font-bold tracking-[0.22em] text-[#00D9FF] uppercase sm:text-sm">
                  {settings.tagline}
                </p>
                <h3 className="font-display text-3xl font-bold text-white sm:text-5xl">
                  {settings.eventName}
                </h3>
                <p className="font-display text-base font-bold text-[#FFC928] sm:text-xl">
                  {settings.eventDate} • {settings.collegeName}, Nagapattinam
                </p>

                <div className="flex flex-wrap gap-2 pt-1 text-xs font-bold">
                  <span className="rounded-xl border border-[#00D9FF]/40 bg-[#080D2B]/70 px-3 py-1.5">
                    Classes 10, 11 &amp; 12
                  </span>
                  <span className="rounded-xl border border-[#00D9FF]/40 bg-[#080D2B]/70 px-3 py-1.5">
                    Max 3 Students / Team
                  </span>
                  <span className="rounded-xl border border-[#00D9FF]/40 bg-[#080D2B]/70 px-3 py-1.5">
                    Certificates for All Participants
                  </span>
                  <span className="rounded-xl border border-[#FFC928]/40 bg-[#080D2B]/70 px-3 py-1.5 text-[#FFC928]">
                    Cash Prizes for Winners
                  </span>
                </div>

                <div className="pt-2">
                  <span className="inline-flex items-center gap-2 rounded-xl bg-[#FFC928] px-5 py-2.5 text-sm font-extrabold text-[#080D2B] shadow-lg">
                    <Rocket className="h-4 w-4" />
                    REGISTER NOW
                  </span>
                </div>
              </div>

              <div className="relative z-10 flex flex-col items-center justify-center rounded-2xl border border-[#00D9FF]/40 bg-[#080D2B]/85 p-5 text-center backdrop-blur-md lg:col-span-4">
                {qrDataUrl ? (
                  <>
                    <img src={qrDataUrl} alt="Registration QR Code" className="h-36 w-36 rounded-xl bg-white p-1.5" />
                    <p className="mt-2 font-display text-xs font-bold text-[#00D9FF]">
                      SCAN TO REGISTER
                    </p>
                    <p className="max-w-[200px] truncate text-[10px] text-slate-300">{activeUrl}/register</p>
                  </>
                ) : (
                  <div className="flex h-36 w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#00D9FF]/40 p-3">
                    <QrCode className="h-10 w-10 text-[#00D9FF]/60" />
                    <p className="mt-2 font-display text-xs font-bold text-white">QR CODE AREA</p>
                    <p className="mt-1 text-[11px] text-slate-300">
                      Generated once final URL is set
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Mobile Poster (1080 x 1350 aspect) */}
        <section className="mt-14 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                2. Mobile &amp; Social Poster (1080 × 1350)
              </h2>
              <p className="text-xs text-slate-300">4:5 vertical format for WhatsApp, Instagram, and school notice boards</p>
            </div>
            <button
              type="button"
              disabled={exporting === 'mobile'}
              onClick={() => void handleExportMobilePng()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#00D9FF] px-4 py-2.5 text-xs font-extrabold text-[#080D2B] shadow-lg transition hover:bg-white disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              {exporting === 'mobile' ? 'Rendering 1080×1350 PNG...' : 'Download 1080×1350 PNG'}
            </button>
          </div>

          <div className="mx-auto max-w-lg overflow-hidden rounded-3xl border border-[#00D9FF]/40 bg-gradient-to-b from-[#080D2B] via-[#1746D2]/60 to-[#762BDF]/80 p-6 shadow-2xl sm:aspect-[1080/1350] sm:p-7">
            <div className="flex h-full flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-3">
                <div className="rounded-xl bg-white px-2.5 py-1.5 shadow">
                  <img
                    src={COLLEGE_ASSETS.officialLogo}
                    alt={settings.collegeName}
                    className="h-9 w-auto object-contain"
                  />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFC928] px-3 py-1.5 font-display text-xs font-extrabold text-[#080D2B]">
                  <Calendar className="h-3.5 w-3.5" />
                  {settings.eventDate}
                </span>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/20">
                <img
                  src={COLLEGE_ASSETS.campusMain}
                  alt={`${settings.collegeName} Campus`}
                  className="h-44 w-full object-cover"
                />
              </div>

              <div className="text-center">
                <p className="font-display text-xs font-bold tracking-[0.2em] text-[#00D9FF] uppercase">
                  {settings.tagline}
                </p>
                <h3 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
                  {settings.eventName}
                </h3>
                <p className="mt-1 text-xs font-semibold text-slate-200">
                  {settings.collegeName}, Nagapattinam
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl border border-white/15 bg-[#080D2B]/70 p-3">
                  <Users className="h-4 w-4 text-[#00D9FF]" />
                  <p className="mt-1 font-bold text-white">Classes 10, 11 &amp; 12</p>
                  <p className="text-[11px] text-slate-300">Max 3 Students / Team</p>
                </div>
                <div className="rounded-xl border border-white/15 bg-[#080D2B]/70 p-3">
                  <Trophy className="h-4 w-4 text-[#FFC928]" />
                  <p className="mt-1 font-bold text-[#FFC928]">Cash Prizes</p>
                  <p className="text-[11px] text-slate-300">For Winning Teams</p>
                </div>
                <div className="col-span-2 flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#080D2B]/70 p-3">
                  <Award className="h-4 w-4 shrink-0 text-[#00D9FF]" />
                  <span className="font-semibold text-white">
                    Certificates for All Eligible Participating Students
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#00D9FF]/35 bg-[#080D2B]/85 p-3.5">
                <div>
                  <span className="inline-block rounded-lg bg-[#FFC928] px-3.5 py-1.5 font-display text-xs font-extrabold text-[#080D2B]">
                    REGISTER NOW
                  </span>
                  <p className="mt-2 text-[11px] text-slate-300">
                    Helpline: {settings.contactNumber}
                  </p>
                </div>

                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt="Registration QR Code"
                    className="h-20 w-20 rounded-lg bg-white p-1"
                  />
                ) : (
                  <div className="flex h-20 w-24 flex-col items-center justify-center rounded-lg border border-dashed border-[#00D9FF]/45 bg-white/5 p-1.5 text-center">
                    <QrCode className="h-5 w-5 text-[#00D9FF]" />
                    <span className="mt-1 text-[9px] font-bold text-slate-200">QR Area</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
