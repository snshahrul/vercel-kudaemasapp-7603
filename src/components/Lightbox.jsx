import { useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function Lightbox({ items, index, onClose, onPrev, onNext, labels }) {
  const item = items[index];

  const handleKey = useCallback(
    (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    },
    [onClose, onPrev, onNext]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [handleKey]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
        aria-label={labels.close}
      >
        <X size={22} />
      </button>

      {/* Prev */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 md:left-6"
        aria-label={labels.prev}
      >
        <ChevronLeft size={26} />
      </button>

      {/* Next */}
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 md:right-6"
        aria-label={labels.next}
      >
        <ChevronRight size={26} />
      </button>

      {/* Content */}
      <figure
        className="relative max-h-[85vh] max-w-5xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex aspect-video max-h-[75vh] w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-red to-brand-dark">
          <img
            src={item.src}
            alt={item.caption}
            className="max-h-full max-w-full object-contain"
            decoding="async"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        </div>
        <figcaption className="mt-3 text-center text-sm font-semibold text-white">
          {item.caption}
          <span className="ml-2 text-gray-400">
            ({index + 1}/{items.length})
          </span>
        </figcaption>
      </figure>
    </div>
  );
}