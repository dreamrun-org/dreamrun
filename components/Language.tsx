'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { lookup, type Lang } from '@/lib/i18n';

type Language = Lang;
const LanguageContext = createContext<{language: Language; setLanguage: (language: Language) => void}>({language: 'de', setLanguage: () => {}});
export function LanguageProvider({children}: {children: ReactNode}) {
  const [language, setLanguageState] = useState<Language>('de');
  useEffect(() => { if (localStorage.getItem('dream-language') === 'en') setLanguageState('en'); }, []);
  useEffect(() => {
    // Nur das lang-Attribut; der Seitentitel kommt aus den Metadaten der Seite.
    document.documentElement.lang = language;
  }, [language]);
  function setLanguage(value: Language) { localStorage.setItem('dream-language', value); setLanguageState(value); }
  return <LanguageContext.Provider value={{language, setLanguage}}>{children}</LanguageContext.Provider>;
}
export function useLanguage() { return useContext(LanguageContext); }
export function useT() {
  const {language} = useLanguage();
  return (key: string, vars?: Record<string, string | number>) => lookup(language, key, vars);
}
export function Translation({de, en}: {de: ReactNode; en: ReactNode}) { return useLanguage().language === 'en' ? en : de; }
export function LanguageSwitch() {
  const {language, setLanguage} = useLanguage();
  return <div className="language-switch" aria-label="Language / Sprache"><button type="button" aria-pressed={language === 'de'} onClick={() => setLanguage('de')}>DE</button><span>/</span><button type="button" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button></div>;
}
