import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { translations } from '../data/translations';

export const LanguageContext = createContext(null);

const STORAGE_KEY = 'sony_pref_lang';

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'hi' || saved === 'en' ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  const setLanguage = useCallback((nextLang) => {
    if (nextLang !== 'en' && nextLang !== 'hi') return;
    setLangState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage access errors in private browsing
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(lang === 'en' ? 'hi' : 'en');
  }, [lang, setLanguage]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback(
    (key, fallback = '') => {
      return translations[lang]?.[key] ?? translations.en?.[key] ?? fallback ?? key;
    },
    [lang]
  );

  const pick = useCallback(
    (enText, hiText) => {
      return lang === 'hi' && hiText ? hiText : enText;
    },
    [lang]
  );

  const value = useMemo(
    () => ({
      lang,
      isHindi: lang === 'hi',
      setLanguage,
      toggleLanguage,
      t,
      pick,
    }),
    [lang, setLanguage, toggleLanguage, t, pick]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
