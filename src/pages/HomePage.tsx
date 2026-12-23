import { CertificatesPrizes } from '../components/home/CertificatesPrizes';
import { EligibilitySection } from '../components/home/EligibilitySection';
import { HeroSection } from '../components/home/HeroSection';
import { HighlightsSection } from '../components/home/HighlightsSection';
import { COLLEGE_ASSETS } from '../config/eventConfig';

export function HomePage() {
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
      <EligibilitySection />
      <HighlightsSection />

      <CertificatesPrizes />

    </div>
  );
}
