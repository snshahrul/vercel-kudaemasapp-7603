import { Building2, MapPin, BadgeCheck } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";

export default function About() {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <section id="about" className="relative overflow-hidden bg-brand-cream section-pad">
      <div className="container-x relative grid gap-12 md:grid-cols-2 md:items-center">
        <div>
          <Reveal>
            <p className="eyebrow">{a.eyebrow}</p>
            <h2 className="section-title">{a.title}</h2>
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-6 text-lg leading-relaxed text-gray-700">{a.p1}</p>
            <p className="mt-4 text-base leading-relaxed text-gray-600 md:text-lg">
              {a.p2}
            </p>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <div className="card card-hover flex items-start gap-3.5 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                  <Building2 size={21} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">
                    {a.founded}
                  </p>
                  <p className="mt-1 text-sm font-bold text-brand-black">
                    {a.foundedValue}
                  </p>
                </div>
              </div>

              <div className="card card-hover flex items-start gap-3.5 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                  <MapPin size={21} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">
                    {a.hq}
                  </p>
                  <p className="mt-1 text-sm font-bold text-brand-black">
                    {a.hqValue}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="relative">
          <div className="relative">
            {/* Offset frame */}
            <div className="absolute -bottom-5 -right-5 hidden h-full w-full rounded-4xl border border-brand-sand md:block" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-4xl shadow-lift">
              <img
                src="/gallery/about-zr.png"
                alt="Zulhaiqal Resources team at work"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
               decoding="async" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              <div className="relative flex h-full w-full flex-col items-center justify-end p-8 text-center text-white">
                <img
                  src="/logo.png"
                  alt="Zulhaiqal Resources logo"
                  className="mb-2 h-12 w-auto drop-shadow-lg"
                 decoding="async" />
                <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.3em] drop-shadow">
                  Zulhaiqal Resources
                </p>
                <p className="mt-3 text-xs leading-relaxed text-gray-200">
                  Menara Arina Uniti, Unit 12-01A, Tingkat 12,
                  <br />
                  Jalan Raja Muda Abdul Aziz, Kampung Bharu,
                  <br />
                  50300 Kuala Lumpur
                </p>
              </div>
            </div>

            {/* Floating "Registered" badge */}
            <div className="absolute -bottom-6 -left-6 hidden items-center gap-3 rounded-2xl bg-white p-5 shadow-lift ring-1 ring-black/5 md:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-red text-white">
                <BadgeCheck size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-red">
                  {a.registered}
                </p>
                <p className="mt-0.5 text-sm font-bold text-brand-black">
                  {a.registeredValue}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
