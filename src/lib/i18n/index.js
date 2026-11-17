"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { LANG_KEY } from "../config";
import uz from "./uz";
import ru from "./ru";
import en from "./en";

export const LANGUAGES = [
  { code: "uz", label: "O'zbekcha", short: "UZ" },
  { code: "ru", label: "Русский", short: "RU" },
  { code: "en", label: "English", short: "EN" },
];

const dictionaries = { uz, ru, en };
const I18nContext = createContext(null);

function lookup(dict, key) {
  return key.split(".").reduce((obj, part) => (obj == null ? undefined : obj[part]), dict);
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState("uz");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      if (saved && dictionaries[saved]) setLangState(saved);
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((code) => {
    setLangState(code);
    try {
      window.localStorage.setItem(LANG_KEY, code);
    } catch {
      /* storage unavailable */
    }
  }, []);

  /** t("nav.cart") → translated string; falls back to Uzbek, then to the key. */
  const t = useCallback(
    (key) => {
      const value = lookup(dictionaries[lang], key) ?? lookup(uz, key);
      return value ?? key;
    },
    [lang]
  );

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
