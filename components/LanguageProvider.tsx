'use client';

import React, { createContext, useContext, useEffect, useSyncExternalStore } from 'react';
import { MotionConfig } from 'motion/react';
import { type Lang } from '@/lib/copy';

export type { Lang } from '@/lib/copy';
export { NAV_LABELS } from '@/lib/copy';

interface LanguageContextValue {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  setLang: (lang: Lang) => void;
}

const listeners = new Set<() => void>();

function subscribeLang(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === 'boda-lang') callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

function getLangSnapshot(): Lang {
  try {
    const saved = window.localStorage.getItem('boda-lang');
    if (saved === 'fr' || saved === 'en' || saved === 'ar') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'fr';
}

function getServerLangSnapshot(): Lang {
  return 'fr';
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'fr',
  dir: 'ltr',
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribeLang, getLangSnapshot, getServerLangSnapshot);
  const dir: 'ltr' | 'rtl' = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', dir);
  }, [lang, dir]);

  const setLang = (next: Lang) => {
    try {
      window.localStorage.setItem('boda-lang', next);
    } catch {
      // Ignore storage errors
    }
    listeners.forEach((cb) => cb());
  };

  return (
    <LanguageContext.Provider value={{ lang, dir, setLang }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
