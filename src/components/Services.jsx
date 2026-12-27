import { Zap, HardHat, Wrench, Package, Sparkles, Cable, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";

const icons = [Zap, HardHat, Wrench, Package, Sparkles, Cable];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function Services() {
  const { t, lang } = useLanguage();
  const s = t.services;
  const base = lang === "bm" ? "/bm" : "/en";

  return (
    <section id="services" className="relative overflow-hidden bg-brand-black section-pad">
      {/* Background photo */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/gallery/services-bg.jpg')" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-black/95 via-black/90 to-brand-dark/80"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-grid-dark" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-brand-red opacity-25 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-brand-red opacity-20 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow-center">{s.eyebrow}</p>
          <h2 className="section-title-light">{s.title}</h2>
          <p className="mt-4 text-gray-300">{s.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {s.items.map((item, i) => {
            const Icon = icons[i];
            const slug = slugify(item.title);
            return (
              <Reveal key={item.title} delay={(i % 3) * 90}>
                <Link
                  to={`${base}/services/${slug}`}
                  className="group relative h-full overflow-hidden rounded-3xl border border-brand-red/20 bg-brand-red/5 p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-red/50 hover:bg-brand-red/10 hover:shadow-[0_24px_60px_-24px_rgba(176,17,22,0.6)]"
                >
                  {/* Big index number */}
                  <span className="pointer-events-none absolute right-5 top-4 font-display text-4xl font-extrabold text-white/[0.07] transition-colors duration-300 group-hover:text-brand-red/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Corner glow */}
                  <div
                    className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-red opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-50"
                    aria-hidden="true"
                  />

                  {/* Icon */}
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-red/15 text-red-300 ring-1 ring-brand-red/30 transition-all duration-300 group-hover:bg-brand-red group-hover:text-white group-hover:ring-brand-red">
                    <Icon size={22} />
                  </div>

                  <h3 className="font-display text-lg font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-gray-300">
                    {item.desc}
                  </p>

                  <ArrowUpRight
                    size={18}
                    className="mt-5 text-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-brand-red"
                  />

                  {/* Bottom red line */}
                  <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand-red via-red-400 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
