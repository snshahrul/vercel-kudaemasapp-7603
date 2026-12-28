import { ArrowRight, Phone, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";

export default function Hero() {
  const { t } = useLanguage();
  const h = t.hero;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-brand-ink text-white"
    >
      {/* ═══ Moving Quote Banner ═══ */}
      <div className="relative overflow-hidden border-b border-white/10 bg-transparent">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-brand-ink to-transparent md:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-brand-ink to-transparent md:w-24" />

        <div className="flex w-max animate-marquee">
          {[0, 1].map((loop) => (
            <div
              key={loop}
              className="flex shrink-0 items-center gap-3 whitespace-nowrap px-6 py-2.5"
              aria-hidden={loop === 1}
            >
              {Array.from({ length: 4 }).map((_, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white sm:text-xs"
                >
                  <Sparkles size={13} className="shrink-0 text-yellow-300" />
                  {t.tagline}
                  <span className="text-white/50">•</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_85%)]" />
      <div className="pointer-events-none absolute -left-40 -top-32 h-[28rem] w-[28rem] rounded-full bg-brand-red/30 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-48 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-brand-red/20 blur-[140px]" />

      <div className="container-x relative grid gap-12 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-24 lg:py-28">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] py-1.5 pl-2 pr-4 text-[11px] font-bold uppercase tracking-[0.16em] text-red-200 backdrop-blur">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-red text-white">
                <ShieldCheck size={14} />
              </span>
              {h.badge}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl lg:text-[3.6rem]">
              {h.title1}{" "}
              <span className="relative inline-block text-brand-red">
                {h.titleAccent}
                <span className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-brand-red/60" />
              </span>{" "}
              {h.title2}
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-300 md:text-lg">
              {h.subtitle}
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <a href="#contact" className="btn-primary group">
                {h.ctaPrimary}
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <a href="tel:+60173670403" className="btn-ghost">
                <Phone size={17} /> 017-367 0403
              </a>
            </div>
          </Reveal>

          <Reveal delay={260}>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-3">
              {[
                { label: h.stats.cidb, value: "G1" },
                { label: h.stats.founded, value: "2019" },
                { label: h.stats.location, value: h.stats.locationValue },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 backdrop-blur-sm"
                >
                  <dd className="font-display text-2xl font-extrabold leading-none text-white">
                    {s.value}
                  </dd>
                  <dt className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-400">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Visual */}
        <Reveal delay={180} className="relative hidden md:block">
          <div className="relative pl-6 pr-5 pt-5">
            {/* Offset red frame */}
            <div className="absolute bottom-5 left-10 right-0 top-0 rounded-4xl border border-brand-red/50" />

            <div className="relative overflow-hidden rounded-4xl shadow-lift ring-1 ring-white/10">
              <img
                src="/gallery/hero-specialisation.webp"
                alt={h.feature.title}
                className="block h-[460px] w-full object-cover object-center lg:h-[520px]"
                decoding="async"
                fetchPriority="high"
                loading="eager"
                width="1200"
                height="800"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-black/55 p-5 backdrop-blur-md">
                <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-red-300">
                  <CheckCircle2 size={14} /> {h.feature.label}
                </p>
                <h2 className="mt-2 font-display text-xl font-extrabold text-white lg:text-2xl">
                  {h.feature.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">
                  {h.feature.desc}
                </p>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute left-0 top-12 z-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-brand-red px-4 py-3 shadow-glow">
              <ShieldCheck size={22} />
              <div className="leading-tight">
                <p className="text-[10px] font-bold uppercase tracking-widest text-red-100">
                  {h.stats.cidb}
                </p>
                <p className="font-display text-lg font-extrabold">G1</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Mobile image */}
        <Reveal delay={120} className="relative md:hidden">
          <div className="relative overflow-hidden rounded-3xl shadow-lift ring-1 ring-white/10">
            <img
              src="/gallery/hero-specialisation.webp"
              alt={h.feature.title}
              className="h-64 w-full object-cover"
              decoding="async"
              loading="lazy"
              width="1200"
              height="800"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/10 bg-black/55 p-4 backdrop-blur-md">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-red-300">
                {h.feature.label}
              </p>
              <h2 className="mt-1 font-display text-lg font-extrabold text-white">
                {h.feature.title}
              </h2>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
