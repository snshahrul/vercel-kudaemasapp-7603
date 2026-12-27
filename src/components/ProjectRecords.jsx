import { Building2, CalendarDays, MapPin, Wallet, FileCheck2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";

export default function ProjectRecords() {
  const { t } = useLanguage();
  const r = t.projectRecords;

  return (
    <section id="records" className="relative overflow-hidden bg-white section-pad">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />

      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow-center">{r.eyebrow}</p>
          <h2 className="section-title">{r.title}</h2>
          <p className="section-lead">{r.subtitle}</p>
        </Reveal>

        <div className="mt-14 space-y-6">
          {r.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <article className="group relative overflow-hidden rounded-4xl border border-black/[0.06] bg-brand-cream p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/25 hover:shadow-lift md:p-8">
                {/* Accent bar */}
                <span className="absolute inset-y-0 left-0 w-1.5 bg-brand-red" />

                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div className="max-w-3xl pl-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-red px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                        <CalendarDays size={13} /> {item.year}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-gray-700">
                        <Building2 size={13} className="text-brand-red" /> {item.client}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-extrabold leading-snug text-brand-black md:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-600 md:text-[15px]">
                      {item.desc}
                    </p>
                  </div>

                  <dl className="grid shrink-0 gap-3 rounded-3xl border border-black/5 bg-white p-4 md:w-72">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                        <MapPin size={15} />
                      </span>
                      <div>
                        <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-gray-400">
                          {r.locationLabel}
                        </dt>
                        <dd className="text-[13px] font-semibold text-brand-black">
                          {item.location}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                        <Wallet size={15} />
                      </span>
                      <div>
                        <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-gray-400">
                          {r.valueLabel}
                        </dt>
                        <dd className="text-[13px] font-semibold text-brand-black">
                          {item.value}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                        <FileCheck2 size={15} />
                      </span>
                      <div>
                        <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-gray-400">
                          {r.statusLabel}
                        </dt>
                        <dd className="text-[13px] font-semibold text-brand-black">
                          {item.status}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
