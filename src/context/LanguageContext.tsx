import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Language, LocalizedText } from '../types/i18n';
import { LANGUAGE_STORAGE_KEY, LanguageContext } from './language';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'pt-BR';
  }

  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === 'pt-BR' || stored === 'en') {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }

  return 'pt-BR';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors
    }
  }, [language]);

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((current) => (current === 'pt-BR' ? 'en' : 'pt-BR'));
  }, []);

  const t = useCallback(
    (text: LocalizedText) => {
      return text[language];
    },
    [language],
  );

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t,
    }),
    [language, setLanguage, toggleLanguage, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
