import React, { useState, useEffect } from "react";
import { availableLanguages, translations, defaultLanguage } from "../locales";
import { applyGoogleTranslation } from "../utils/googleTranslate";
import { LanguageContext } from "./languageContextInstance";

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio_lang");
      if (saved && translations[saved]) return saved;
      const browserLang = navigator.language?.split("-")[0]?.toLowerCase();
      if (browserLang && translations[browserLang]) return browserLang;
    } catch {
      // LocalStorage access may fail in restricted iframes
    }
    return defaultLanguage;
  });

  const setLanguage = (langCode) => {
    const isValid = availableLanguages.some((l) => l.code === langCode);
    if (!isValid) return;

    setLanguageState(langCode);
    try {
      localStorage.setItem("portfolio_lang", langCode);
    } catch {
      // ignore
    }
    document.documentElement.lang = langCode;
    applyGoogleTranslation(langCode);
  };

  useEffect(() => {
    document.documentElement.lang = language;
    if (language !== "en") {
      applyGoogleTranslation(language);
    }
  }, [language]);

  const t = (path, fallback = "") => {
    const getVal = (obj, p) => {
      if (!obj) return undefined;
      const keys = p.split(".");
      let cur = obj;
      for (const k of keys) {
        if (cur && typeof cur === "object" && k in cur) {
          cur = cur[k];
        } else {
          return undefined;
        }
      }
      return cur;
    };

    const currentDict = translations[language] || translations[defaultLanguage];
    const val = getVal(currentDict, path);
    if (val !== undefined) return val;

    const fallbackDict = translations[defaultLanguage];
    const fallbackVal = getVal(fallbackDict, path);
    if (fallbackVal !== undefined) return fallbackVal;

    return fallback || path;
  };

  const currentLanguageMeta =
    availableLanguages.find((l) => l.code === language) || availableLanguages[0];

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        languages: availableLanguages,
        currentLanguageMeta
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};
