"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { languageOptions, translations, type Language } from "./translations";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (typeof translations)[Language];
  direction: "ltr" | "rtl";
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const storageKey = "daymark-language";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const direction = languageOptions.find((option) => option.code === language)?.direction ?? "ltr";

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    if (saved && Object.hasOwn(translations, saved)) setLanguageState(saved as Language);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    document.title = translations[language].meta.title;
    document.querySelector("meta[name=\"description\"]")?.setAttribute("content", translations[language].meta.description);
    window.localStorage.setItem(storageKey, language);
  }, [language, direction]);

  const setLanguage = useCallback((nextLanguage: Language) => setLanguageState(nextLanguage), []);
  const value = useMemo(() => ({ language, setLanguage, t: translations[language], direction }), [language, setLanguage, direction]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}


