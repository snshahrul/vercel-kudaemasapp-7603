import { useLanguage } from "../context/LanguageContext";

export default function LanguageToggle({ className = "" }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`relative inline-flex items-center rounded-full bg-gray-100 p-1 text-xs font-bold ${className}`}
      role="group"
      aria-label="Language switcher"
    >
      {/* sliding pill */}
      <span
        className={`pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-brand-red shadow transition-transform duration-300 ease-out ${
          lang === "bm" ? "translate-x-full" : "translate-x-0"
        }`}
        aria-hidden="true"
      />
      <button
        onClick={() => setLang("en")}
        className={`relative z-10 w-12 rounded-full py-1 transition-colors ${
          lang === "en" ? "text-white" : "text-gray-600 hover:text-brand-red"
        }`}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
      <button
        onClick={() => setLang("bm")}
        className={`relative z-10 w-12 rounded-full py-1 transition-colors ${
          lang === "bm" ? "text-white" : "text-gray-600 hover:text-brand-red"
        }`}
        aria-pressed={lang === "bm"}
      >
        BM
      </button>
    </div>
  );
}