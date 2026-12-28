import { createContext, useContext, useEffect, useState, useCallback, useMemo, startTransition } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { translations } from "../i18n/translations";

const LanguageContext = createContext(null);
const FadeContext = createContext(false);

function detectInitialLang() {
  if (typeof window === "undefined") return "en";

  // 1. URL path wins: /bm/* → BM, /en/* → EN
  const path = window.location.pathname;
  if (path.startsWith("/bm")) return "bm";
  if (path.startsWith("/en")) return "en";

  // 2. Query param: ?lang=bm
  const params = new URLSearchParams(window.location.search);
  const q = params.get("lang");
  if (q === "bm" || q === "en") return q;

  // 3. Saved preference
  const saved = localStorage.getItem("lang");
  if (saved === "bm" || saved === "en") return saved;

  // 4. Browser language
  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("ms")) return "bm";
  return "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectInitialLang);
  const [fading, setFading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Persist + html lang
  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang === "bm" ? "ms" : "en";
  }, [lang]);

  // Keep URL in sync with language
  useEffect(() => {
    const prefix = lang === "bm" ? "/bm" : "/en";
    if (!location.pathname.startsWith(prefix)) {
      navigate(toLangPath(prefix, location), { replace: true });
    }
  }, [lang, location.pathname, location.search, location.hash, navigate]);

  // Language switch with fade (defer non-urgent work to avoid blocking INP)
  const setLang = useCallback((next) => {
    if (next === lang) return;
    setFading(true);
    window.setTimeout(() => {
      startTransition(() => {
        setLangState(next);
        setFading(false);
      });
    }, 180);
  }, [lang]);

  const toggle = useCallback(() => setLang(lang === "en" ? "bm" : "en"), [lang, setLang]);

  const t = translations[lang];

  // Fade state lives in its own context so a fade change does not re-render
  // every component that reads the language.
  const value = useMemo(() => ({ lang, setLang, toggle, t }), [lang, setLang, toggle, t]);

  return (
    <LanguageContext.Provider value={value}>
      <FadeContext.Provider value={fading}>{children}</FadeContext.Provider>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

export function useFading() {
  return useContext(FadeContext);
}

// Swap the /en or /bm prefix but keep the rest of the path, query and #section.
function toLangPath(prefix, location) {
  const rest = location.pathname.replace(/^\/(en|bm)/, "");
  return `${prefix}${rest}${location.search}${location.hash}`;
}