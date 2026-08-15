import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { I18N, HERO_WORDS } from '../i18n';
import ScrollTrigger from '../animations/scrollTrigger';

const STORAGE_KEY = 'cl_lang';
const LanguageContext = createContext(null);

function getInitialLang() {
  if (typeof window === 'undefined') return 'en';
  return localStorage.getItem(STORAGE_KEY) || 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('lang-ar', lang === 'ar');
    localStorage.setItem(STORAGE_KEY, lang);
    // Text length changes (esp. Arabic vs English) shift section heights,
    // which matters for the pinned baking/decorating ScrollTriggers.
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(raf);
  }, [lang]);

  const t = useCallback((key) => I18N[lang][key] ?? key, [lang]);
  const heroWords = HERO_WORDS[lang];

  const value = useMemo(() => ({ lang, setLang, t, heroWords }), [lang, t, heroWords]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}
