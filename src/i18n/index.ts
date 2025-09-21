import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
// If you prefer loading files via HTTP: import HttpBackend from "i18next-http-backend";

// Local (bundled) resources:
import en from "@/locales/en/common.json";
import ar from "@/locales/ar/common.json";

const resources = {
  en: { common: en },
  ar: { common: ar },
} as const;

i18n
  // .use(HttpBackend) // uncomment if you’ll load /locales/{lng}/{ns}.json over HTTP
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    supportedLngs: ["en", "ar"],
    ns: ["common"],
    defaultNS: "common",
    detection: {
      // order of detection and where to cache the language
      order: ["querystring", "localStorage", "cookie", "navigator", "htmlTag"],
      caches: ["localStorage", "cookie"],
    },
    interpolation: {
      escapeValue: false,
      // Simple date formatting with Intl:
      format: (value, format, lng) => {
        if (format === "date" && value instanceof Date) {
          return new Intl.DateTimeFormat(lng, { dateStyle: "medium" }).format(value);
        }
        return String(value);
      },
    },
    // If using HttpBackend:
    // backend: { loadPath: "/locales/{{lng}}/{{ns}}.json" },
  });

// Update <html lang> and dir on language changes (RTL for Arabic)
const applyHtmlAttrs = (lng: string) => {
  const el = document.documentElement;
  el.setAttribute("lang", lng);
  el.setAttribute("dir", lng === "ar" ? "rtl" : "ltr");
};
applyHtmlAttrs(i18n.resolvedLanguage || i18n.language);
i18n.on("languageChanged", applyHtmlAttrs);

export default i18n;
