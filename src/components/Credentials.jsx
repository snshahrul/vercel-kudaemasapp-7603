import { FileBadge, Landmark, Wallet, ShieldCheck, Check } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";

const icons = [FileBadge, ShieldCheck, Landmark, Wallet];

export default function Credentials() {
  const { t } = useLanguage();
  const c = t.credentials;

  return (
    <section id="credentials" className="bg-brand-black section-pad">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark" />
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow-center">{c.eyebrow}</p>
          <h2 className="section-title-light">{c.title}</h2>
          <p className="section-lead text-gray-300">{c.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={item.label} delay={i * 80}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/30 hover:bg-black/60 hover:shadow-lift">
                  <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-red to-brand-dark transition-transform duration-500 group-hover:scale-x-100" />

                  <div className="flex items-start justify-between">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-red shadow-soft ring-1 ring-black/5 transition-all duration-300 group-hover:bg-brand-red group-hover:text-white group-hover:ring-brand-red">
                      <Icon size={22} />
                    </div>
                    <span className="font-display text-3xl font-extrabold text-white/[0.1] transition-colors duration-300 group-hover:text-brand-red/20">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-gray-400">
                    {item.label}
                  </h3>
                  <ul className="mt-2.5 space-y-1.5">
                    {item.values.map((v) => (
                      <li
                        key={v}
                        className="flex items-start gap-2 text-sm font-bold tracking-wide text-gray-200"
                      >
                        <Check size={15} className="mt-0.5 shrink-0 text-brand-red" />
                        <span className="break-words">{v}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
