import { createContext, useContext, useState, useCallback } from "react";
import { type Lang, type I18nKey, t as translate } from "../data/i18n";

interface I18nCtx {
  lang: Lang;
  toggleLang: () => void;
  t: (key: I18nKey, params?: Record<string, any>) => string;
}

const I18nContext = createContext<I18nCtx>({
  lang: "zh",
  toggleLang: () => {},
  t: (key) => key,
});

export const useI18n = () => useContext(I18nContext);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("lang") as Lang) || "zh";
    }
    return "zh";
  });

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next = prev === "zh" ? "en" : "zh";
      localStorage.setItem("lang", next);
      return next;
    });
  }, []);

  // 支持 t(key, params) 插值
  const t = useCallback((key: I18nKey, params?: Record<string, any>) => {
    let str = translate(key, lang);
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        str = str.replace(new RegExp(`{${k}}`, 'g'), String(v));
      });
    }
    return str;
  }, [lang]);

  return (
    <I18nContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}
