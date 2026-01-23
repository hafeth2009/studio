'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import en from '@/locales/en.json';
import ar from '@/locales/ar.json';

type Locale = 'en' | 'ar';
type Translations = typeof en;

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: keyof Translations, options?: { [key: string]: string | number }) => string;
  dir: 'ltr' | 'rtl';
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

const translations = { en, ar };

function getNestedTranslation(key: string, translations: any): string | undefined {
  return key.split('.').reduce((obj, k) => (obj ? obj[k] : undefined), translations);
}

export const LocaleProvider = ({ children }: { children: React.ReactNode }) => {
  const [locale, setLocaleState] = useState<Locale>('en');
  const [isMounted, setIsMounted] = useState(false);
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    const storedLocale = localStorage.getItem('locale') as Locale;
    if (storedLocale && ['en', 'ar'].includes(storedLocale)) {
      setLocaleState(storedLocale);
    }
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      document.documentElement.lang = locale;
      document.documentElement.dir = dir;
    }
  }, [locale, dir, isMounted]);

  const setLocale = (newLocale: Locale) => {
    localStorage.setItem('locale', newLocale);
    setLocaleState(newLocale);
    // You might want to refresh the page or use next-intl for seamless transitions
  };

  const t = (key: keyof Translations, options?: { [key: string]: string | number }) => {
    const translation = getNestedTranslation(key, translations[locale]) || getNestedTranslation(key, translations.en) || key;

    if (options) {
        return Object.entries(options).reduce((acc, [optKey, optValue]) => {
            return acc.replace(`{${optKey}}`, String(optValue));
        }, translation);
    }
    return translation;
};

  if (!isMounted) {
    return null;
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t, dir }}>
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => {
  const context = useContext(LocaleContext);
  if (context === undefined) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
};
