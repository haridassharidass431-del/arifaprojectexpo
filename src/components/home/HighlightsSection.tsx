import { COLLEGE_ASSETS } from '../../config/eventConfig';
import { useLanguage } from '../../context/LanguageContext';

export function HighlightsSection() {
  const { t } = useLanguage();

  return (
    <section className="relative py-10 sm:py-14" aria-label={t('Arifa Innovation & Incubation Council (AIIC)')}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.18em] text-[#FFC928] uppercase">
              {t('Innovation Space')}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              {t('Arifa Innovation & Incubation Council (AIIC)')}
            </h2>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            {[
              {
                src: COLLEGE_ASSETS.incubationPhoto,
                alt: 'Arifa Innovation and Incubation Council Workspace',
                label: 'AIIC Campus',
              },
              {
                src: COLLEGE_ASSETS.campusAiic,
                alt: 'Arifa Innovation and Incubation Council facilities',
                label: 'Innovation Facilities',
              },
              {
                src: COLLEGE_ASSETS.campusMain,
                alt: 'Arifa Institute of Technology campus',
                label: 'Campus Innovation',
              },
            ].map((photo, index) => (
              <div
                key={photo.label}
                className="glass-card group overflow-hidden rounded-3xl p-2"
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <img
                  src={photo.src}
                  alt={t(photo.alt)}
                  loading="lazy"
                  className="h-52 w-full rounded-2xl object-cover transition duration-500 group-hover:scale-[1.03] sm:h-60"
                />
                <p className="px-2 py-3 text-center text-xs font-bold tracking-wider text-[#00D9FF] uppercase">
                  {t(photo.label)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
