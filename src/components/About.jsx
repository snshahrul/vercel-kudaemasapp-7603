import { Building2, MapPin, BadgeCheck, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";

const ADDRESS_QUERY =
  "Menara Arina Uniti, Jalan Raja Muda Abdul Aziz, Kampung Bharu, 50300 Kuala Lumpur";
const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS_QUERY)}&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_QUERY)}`;

export default function About() {
  const { lang, t } = useLanguage();
  const a = t.about;

  return (
    <section id="about" className="relative overflow-hidden bg-brand-ink section-pad">
      {/* Building photo as the section background */}
      <img
        src="/gallery/about-zr.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-ink/70 via-brand-ink/60 to-brand-ink/70" />
      {/* Extra scrim behind the text for readability, keeping the photo visible elsewhere */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-ink/80 via-brand-ink/55 to-transparent md:bg-gradient-to-r md:from-brand-ink/80 md:via-brand-ink/55 md:to-transparent" />

      <div className="container-x relative grid gap-12 md:grid-cols-2 md:items-center">
        <div>
          <Reveal>
            <p className="eyebrow">{a.eyebrow}</p>
            <h2 className="section-title-light">{a.title}</h2>
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-6 text-lg leading-relaxed text-gray-200">{a.p1}</p>
            <p className="mt-4 text-base leading-relaxed text-gray-300 md:text-lg">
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
            {/* Location map card */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-4xl bg-white shadow-lift ring-1 ring-white/15">
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between gap-2 bg-white px-4 py-3.5 sm:px-5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                      <MapPin size={17} />
                    </span>
                    <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-black">
                      {a.mapTitle}
                    </p>
                  </div>
                  <a
                    href={MAP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-bold text-brand-red hover:underline"
                  >
                    {a.mapOpen} <ArrowUpRight size={14} />
                  </a>
                </div>

                <div className="relative flex-1 bg-brand-cream">
                  <iframe
                    title={a.mapTitle}
                    src={`${MAP_EMBED}&hl=${lang === "bm" ? "ms" : "en"}`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </div>

                <div className="bg-brand-ink px-5 py-4 text-center text-xs leading-relaxed text-gray-200">
                  Menara Arina Uniti, Unit 12-01A, Tingkat 12,
                  <br />
                  Jalan Raja Muda Abdul Aziz, Kampung Bharu,
                  <br />
                  50300 Kuala Lumpur
                </div>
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
