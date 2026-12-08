import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { TAMIL_TRANSLATIONS } from '../config/translations';

export type SiteLanguage = 'en' | 'ta';

interface LanguageContextValue {
  language: SiteLanguage;
  setLanguage: (language: SiteLanguage) => void;
  t: (text: string) => string;
  formatDate: (date: string) => string;
}

const LANGUAGE_STORAGE_KEY = 'arifa-project-expo-language';
const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function getInitialLanguage(): SiteLanguage {
  try {
    return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === 'ta' ? 'ta' : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<SiteLanguage>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // The selected language still works for the current page if storage is unavailable.
    }
  }, [language]);

  const t = (text: string) => {
    if (language === 'en') return text;
    const fullNameError = text.match(/^Member (\d+) full name is required\.$/);
    if (fullNameError) return `உறுப்பினர் ${fullNameError[1]} முழுப் பெயர் அவசியம்.`;
    const schoolNameError = text.match(/^Member (\d+) school name is required\.$/);
    if (schoolNameError) return `உறுப்பினர் ${schoolNameError[1]} பள்ளிப் பெயர் அவசியம்.`;
    return TAMIL_TRANSLATIONS[text] ?? text;
  };

  const formatDate = (date: string) => {
    if (language === 'en') return date;
    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) return date;
    return new Intl.DateTimeFormat('ta-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(parsedDate);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, formatDate }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider.');
  }
  return context;
}
