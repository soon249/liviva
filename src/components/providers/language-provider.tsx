"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { dictionaries, type Dict, type Locale } from "@/lib/dictionaries";
import { PAGES, type PageContent } from "@/lib/pages";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Dict;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "liviva-locale";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("zh");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (stored && stored in dictionaries) {
      setLocaleState(stored);
      return;
    }
    const browser = window.navigator.language.toLowerCase();
    if (browser.startsWith("ms")) setLocaleState("ms");
    else if (browser.startsWith("en")) setLocaleState("en");
    else setLocaleState("zh");
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : locale === "ms" ? "ms" : "en";
  }, [locale]);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: dictionaries[locale] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

export function usePages(): PageContent {
  const { locale } = useLanguage();
  return PAGES[locale];
}
