import { useState } from "react";
import { Expand } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";

export default function Gallery() {
  const { t } = useLanguage();
  const g = t.gallery;
  const [index, setIndex] = useState(null);

  return (
    <section id="gallery" className="relative overflow-hidden bg-brand-cream section-pad">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow-center">{g.eyebrow}</p>
          <h2 className="section-title">{g.title}</h2>
          <p className="section-lead">{g.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {g.items.map((item, i) => (
            <Reveal key={item.src} delay={(i % 3) * 90}>
              <button
                onClick={() => setIndex(i)}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl bg-brand-black text-left shadow-soft ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift hover:ring-brand-red/30"
                aria-label={`Open ${item.caption}`}
              >
                {/* Fallback background if image missing */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-red to-brand-dark text-5xl font-black text-white/20">
                  ZR
                </div>
                <img
                  src={item.src}
                  alt={item.caption}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                  className="relative h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

                {/* Expand icon */}
                <span className="absolute right-3 top-3 inline-flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white/90 text-brand-black opacity-0 shadow-lg backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Expand size={16} />
                </span>

                <p className="absolute bottom-4 left-4 right-4 translate-y-2 text-sm font-semibold text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {item.caption}
                </p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {index !== null && (
        <Lightbox
          items={g.items}
          index={index}
          onClose={() => setIndex(null)}
          onPrev={() => setIndex((index - 1 + g.items.length) % g.items.length)}
          onNext={() => setIndex((index + 1) % g.items.length)}
          labels={{ close: g.close, prev: g.prev, next: g.next }}
        />
      )}
    </section>
  );
}
