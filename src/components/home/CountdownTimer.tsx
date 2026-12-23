import { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isStarted: boolean;
}

function calculateRemaining(targetIso: string): TimeParts {
  const targetMs = Date.parse(targetIso);
  const diff = Number.isNaN(targetMs) ? 0 : targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isStarted: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isStarted: false,
  };
}

export function CountdownTimer({ targetIso }: { targetIso: string }) {
  const { t } = useLanguage();
  const [time, setTime] = useState<TimeParts>(() => calculateRemaining(targetIso));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTime(calculateRemaining(targetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetIso]);

  if (time.isStarted) {
    return (
      <div className="inline-flex items-center gap-2 rounded-2xl border border-[#00D9FF]/40 bg-[#00D9FF]/15 px-5 py-3 font-mono text-sm font-bold text-[#00D9FF]">
        {t('PROJECT EXPO 2K27 IS LIVE!')}
      </div>
    );
  }

  const units = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Mins', value: time.minutes },
    { label: 'Secs', value: time.seconds },
  ];

  return (
    <div
      className="countdown-unique grid grid-cols-4 gap-2.5 sm:gap-3.5"
      aria-label={t('Event countdown timer')}
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className="countdown-unit glass-card flex flex-col items-center justify-center rounded-2xl px-3 py-3 sm:px-5 sm:py-4"
        >
          <span className="countdown-number font-mono text-2xl font-black tracking-tight text-white sm:text-3xl">
            {String(unit.value).padStart(2, '0')}
          </span>
          <span className="countdown-label mt-1 text-[10px] font-black tracking-widest text-[#FFC928] uppercase sm:text-xs">
            {t(unit.label)}
          </span>
        </div>
      ))}
    </div>
  );
}
