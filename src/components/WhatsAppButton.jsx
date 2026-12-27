import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const PHONE = "60173670403"; // 017-367 0403 with country code

export default function WhatsAppButton() {
  const { t, lang } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  // Show the tooltip after 2s, then auto-hide after 6s
  useEffect(() => {
    const show = setTimeout(() => setExpanded(true), 2000);
    const hide = setTimeout(() => setExpanded(false), 8000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  if (dismissed) return null;

  const message = encodeURIComponent(t.whatsapp.message);
  const href = `https://wa.me/${PHONE}?text=${message}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-end gap-3">
      {expanded && (
        <div className="relative mb-2 max-w-[220px] rounded-2xl bg-white p-3 pr-8 text-sm font-semibold text-brand-black shadow-xl ring-1 ring-black/5">
          {t.whatsapp.label}
          <button
            onClick={() => setExpanded(false)}
            className="absolute right-1.5 top-1.5 rounded-full p-1 text-gray-400 hover:text-brand-red"
            aria-label="Close"
          >
            <X size={14} />
          </button>
          <span className="absolute -bottom-1.5 right-4 h-3 w-3 rotate-45 bg-white ring-1 ring-black/5" />
        </div>
      )}

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setExpanded(true)}
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:scale-105 hover:shadow-[0_8px_30px_rgba(37,211,102,0.5)]"
        aria-label={t.whatsapp.label}
        title={t.whatsapp.label}
      >
        <MessageCircle size={26} fill="white" className="text-white" />
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-20" />
      </a>
    </div>
  );
}