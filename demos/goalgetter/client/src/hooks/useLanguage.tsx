// client/src/hooks/useLanguage.tsx
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  translations,
  languages,
  type Language,
  type TranslationKey,
} from "@/lib/i18n";

type LangCode = keyof typeof translations; // 'en' | 'ar'

type LanguageContextType = {
  // كود اللغة الحالي ('ar' | 'en')
  lang: LangCode;
  // تغيير اللغة
  setLang: (code: LangCode) => void;
  // دالة الترجمة
  t: (key: TranslationKey) => string;
  // اتجاه الصفحة
  dir: "ltr" | "rtl";
  // فلاغ سريع للـ RTL
  isRTL: boolean;
  // كائن اللغة الحالي (code/name/dir) من i18n.ts
  currentLanguage: Language;
  // سويتش سريع بين اللغتين (أو التبديل إلى كود محدد)
  switchLanguage: (code?: LangCode) => void;
};

const LangCtx = createContext<LanguageContextType | null>(null);

export function LanguageProvider({
  children,
  defaultLanguage = "ar",
  storageKey = "volunteer-language",
}: {
  children: React.ReactNode;
  defaultLanguage?: LangCode;
  storageKey?: string;
}) {
  const [lang, setLang] = useState<LangCode>(() => {
    const stored = localStorage.getItem(storageKey) as LangCode | null;
    return stored ?? defaultLanguage;
  });

  // حدّث lang/dir على <html> وخزّن التفضيل
  useEffect(() => {
    const selected = languages.find((l) => l.code === lang) ?? languages[0];
    const root = document.documentElement;

    root.setAttribute("lang", lang);
    root.setAttribute("dir", selected.dir);
    localStorage.setItem(storageKey, lang);
  }, [lang, storageKey]);

  // ترجمة مع fallback للإنجليزية ثم للمفتاح نفسه
  const t = (key: TranslationKey): string =>
    translations[lang][key] ?? translations.en[key] ?? key;

  const value = useMemo<LanguageContextType>(() => {
    const currentLanguage =
      languages.find((l) => l.code === lang) ?? languages[0];
    const dir = currentLanguage.dir;

    return {
      lang,
      setLang,
      t,
      dir,
      isRTL: dir === "rtl",
      currentLanguage,
      switchLanguage: (code?: LangCode) =>
        setLang(code ?? (lang === "ar" ? "en" : "ar")),
    };
  }, [lang]);

  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

// متوافقة مع الاستيراد الحالي: const { t } = useTranslation();
export function useTranslation() {
  const ctx = useContext(LangCtx);
  if (!ctx) {
    throw new Error("useTranslation must be used within a LanguageProvider");
  }
  return ctx; // يرجّع t, lang, dir, isRTL, ...
}

// اختياري: اسم بديل للمتوافقية
export const useLanguage = useTranslation;
