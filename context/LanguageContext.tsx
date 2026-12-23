"use client";

import React, { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from 'react';

export type Language = 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  /** Picks the text for the current language: tr("Hello", "Bonjour"). */
  tr: <T>(en: T, fr: T) => T;
}

const KEY = 'language';
const titles = {
  en: 'Jason Dhaki | AI & Full-Stack Developer',
  fr: 'Jason Dhaki | Développeur IA et full-stack',
};

// The choice lives in localStorage so it survives a reload. `current` keeps the
// switch working for the visit when the browser blocks storage.
let current: Language | null = null;
const listeners = new Set<() => void>();

function read(): Language {
  if (!current) {
    try {
      current = localStorage.getItem(KEY) === 'fr' ? 'fr' : 'en';
    } catch {
      current = 'en';
    }
  }
  return current;
}

function write(language: Language) {
  current = language;
  try {
    localStorage.setItem(KEY, language);
  } catch {}
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore<Language>(subscribe, read, () => 'en');

  useEffect(() => {
    document.documentElement.lang = language;
    // Next.js can write its own English title after this runs, so keep ours in place.
    const setTitle = () => {
      if (document.title !== titles[language]) document.title = titles[language];
    };
    setTitle();
    const observer = new MutationObserver(setTitle);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [language]);

  const toggleLanguage = () => write(language === 'en' ? 'fr' : 'en');
  const tr = useCallback(<T,>(en: T, fr: T) => (language === 'fr' ? fr : en), [language]);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, tr }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
