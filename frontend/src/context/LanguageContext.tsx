import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import translations from '../i18n/translations';

export type LanguageCode = 'en' | 'hi' | 'mr' | 'gu' | 'hinglish';

interface LanguageOption {
  code: LanguageCode;
  label: string;
  flag: string;
}

interface LanguageContextType {
  language: LanguageCode;
  switchLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
  LANG_OPTIONS: LanguageOption[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANG_OPTIONS: LanguageOption[] = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'hi', label: 'हिन्दी', flag: '🇮🇳' },
  { code: 'mr', label: 'मराठी', flag: '🇮🇳' },
  { code: 'gu', label: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'hinglish', label: 'Hinglish', flag: '🔀' },
];

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<LanguageCode>(() => {
    return (localStorage.getItem('saathi_lang') as LanguageCode) || 'en';
  });

  const switchLanguage = useCallback((lang: LanguageCode) => {
    setLanguage(lang);
    localStorage.setItem('saathi_lang', lang);
  }, []);

  const t = useCallback((key: string) => {
    return translations[language]?.[key] || translations.en[key] || key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, switchLanguage, t, LANG_OPTIONS }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be inside LanguageProvider');
  return ctx;
}
