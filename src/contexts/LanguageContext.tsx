import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'ga' | 'en';

interface LanguageContextType {
  lang: Language;
  toggleLang: () => void;
  t: (ga: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'ga',
  toggleLang: () => {},
  t: (ga) => ga,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('ga');

  const toggleLang = () => {
    setLang((prev) => (prev === 'ga' ? 'en' : 'ga'));
    document.documentElement.lang = lang === 'ga' ? 'en' : 'ga';
  };

  const t = (ga: string, en: string) => (lang === 'ga' ? ga : en);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
