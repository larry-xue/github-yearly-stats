"use client";

import { useState, useEffect } from "react";

type Locale = "en" | "zh";

const messages: Record<Locale, Record<string, string>> = {
  en: require("../messages/en.json"),
  zh: require("../messages/zh.json"),
};

export function useTranslation() {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    const saved = localStorage.getItem("locale") as Locale;
    if (saved && (saved === "en" || saved === "zh")) {
      setLocale(saved);
    } else {
      const browserLang = navigator.language.split("-")[0];
      setLocale(browserLang === "zh" ? "zh" : "en");
    }
  }, []);

  const t = (key: string, params?: Record<string, string | number>) => {
    let message = messages[locale][key] || key;
    if (params) {
      Object.entries(params).forEach(([param, value]) => {
        message = message.replace(`{${param}}`, String(value));
      });
    }
    return message;
  };

  const changeLocale = (newLocale: Locale) => {
    setLocale(newLocale);
    localStorage.setItem("locale", newLocale);
  };

  return { t, locale, changeLocale };
}

