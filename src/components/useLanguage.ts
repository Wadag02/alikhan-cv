"use client";
import { useEffect, useState } from "react";
export type Language = "KZ" | "EN" | "RU";
export function useLanguage() {
  const [lang, setLanguage] = useState<Language>("EN");
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = sessionStorage.getItem("portfolio-language");
        if (saved === "KZ" || saved === "RU" || saved === "EN")
          setLanguage(saved);
      } catch {}
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "KZ" ? "kk" : lang.toLowerCase();
  }, [lang]);
  const setLang = (value: Language) => {
    setLanguage(value);
    try {
      sessionStorage.setItem("portfolio-language", value);
    } catch {}
  };
  const t = (en: string, ru: string, kz: string) =>
    lang === "RU" ? ru : lang === "KZ" ? kz : en;
  return { lang, setLang, t };
}
