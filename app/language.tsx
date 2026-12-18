"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { englishContent } from "./english-content";

export type Language = "ru" | "en";
const storageKey = "equityideas-language";
const LanguageContext = createContext<{ lang: Language; chooseLanguage: (value: Language) => void }>({
  lang: "ru",
  chooseLanguage: () => {},
});

function preferredLanguage(): Language {
  const urlLanguage = new URLSearchParams(window.location.search).get("lang");
  if (urlLanguage === "en" || urlLanguage === "ru") return urlLanguage;
  try {
    return window.localStorage.getItem(storageKey) === "en" ? "en" : "ru";
  } catch {
    return "ru";
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLanguage] = useState<Language>("ru");
  useEffect(() => {
    const sync = () => setLanguage(preferredLanguage());
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === "en" ? "Dmitry Lozovoy — TMT Analyst" : "Дмитрий Лозовой — аналитик TMT";
    document.querySelector('meta[name="description"]')?.setAttribute("content",
      lang === "en"
        ? "Investment ideas, price targets and research on Russian and international TMT markets."
        : "Инвестиционные идеи, целевые цены и аналитические материалы по российскому и международному TMT-сектору.");
  }, [lang]);
  function chooseLanguage(value: Language) {
    setLanguage(value);
    try {
      window.localStorage.setItem(storageKey, value);
    } catch {}
    const url = new URL(window.location.href);
    url.searchParams.set("lang", value);
    window.history.replaceState(window.history.state, "", url);
  }
  return <LanguageContext.Provider value={{ lang, chooseLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const { lang } = useContext(LanguageContext);
  return {
    lang,
    locale: lang === "en" ? "en-US" : "ru-RU",
    t: (ru: string, en: string) => lang === "en" ? en : ru,
    content: (value: string | undefined) => !value || lang === "ru" ? value : (englishContent[value] ?? value),
    internal: (href: string) => {
      if (lang !== "en") return href;
      const [path, hash] = href.split("#", 2);
      return path + (path.includes("?") ? "&" : "?") + "lang=en" + (hash ? "#" + hash : "");
    },
  };
}

export function LanguageSwitch() {
  const { lang, chooseLanguage } = useContext(LanguageContext);
  return (
    <div className="language-switch" role="group" aria-label={lang === "en" ? "Language" : "Язык сайта"}>
      <button type="button" lang="ru" aria-label="Русский" aria-pressed={lang === "ru"} onClick={() => chooseLanguage("ru")}>RU</button>
      <button type="button" lang="en" aria-label="English" aria-pressed={lang === "en"} onClick={() => chooseLanguage("en")}>EN</button>
    </div>
  );
}

const russianMonths = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
const englishDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function localDate(value: string, lang: Language) {
  if (lang === "ru") return value;
  const numeric = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(value);
  const verbal = /^(\d{1,2})\s+([а-яё]+)\s+(\d{4})$/i.exec(value);
  const match = numeric ?? verbal;
  if (!match) return value;
  const month = numeric ? Number(match[2]) - 1 : russianMonths.indexOf(match[2].toLowerCase());
  if (month < 0 || month > 11) return value;
  return englishDate.format(new Date(Date.UTC(Number(match[3]), month, Number(match[1]))));
}

export function localTarget(value: string, lang: Language) {
  if (lang === "ru") return value;
  const match = /^([^\d]*)([\d\s]+)(?:,(\d+))?$/.exec(value);
  if (!match) return englishContent[value] ?? value;
  const digits = match[3]?.length ?? 0;
  return match[1] + Number(match[2].replace(/\s/g, "") + "." + (match[3] ?? "0"))
    .toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function dateOrder(value: string) {
  const [day, month, year] = value.split(".").map(Number);
  return Date.UTC(year, month - 1, day);
}
