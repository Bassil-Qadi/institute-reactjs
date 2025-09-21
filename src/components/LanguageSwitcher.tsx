import { useTranslation } from "react-i18next";

const options = [
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
];

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();

  const changeLang = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-600">{t("changeLang")}:</span>
      <select
        value={i18n.resolvedLanguage}
        onChange={(e) => changeLang(e.target.value)}
        className="border rounded-md px-2 py-1 text-sm"
      >
        {options.map((o) => (
          <option key={o.code} value={o.code}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}
