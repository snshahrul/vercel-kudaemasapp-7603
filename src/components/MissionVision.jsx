import { Target, Eye } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";

export default function MissionVision() {
  const { t } = useLanguage();
  const m = t.mission;

  return (
    <section id="mission" className="relative overflow-hidden bg-brand-cream section-pad">
      <div className="pointer-events-none absolute inset-0 bg-grid-light [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_70%)]" />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <img
          src="/gallery/mission-vision.jpeg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-35"
         decoding="async" />
      </div>

      <div className="container-x relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow-center">{m.eyebrow}</p>
          <h2 className="section-title">{m.title}</h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal delay={60}>
            <div className="group card card-hover relative h-full overflow-hidden p-8 md:p-10">
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand-red/[0.07] transition-transform duration-500 group-hover:scale-125" />
              <span className="pointer-events-none absolute right-8 top-6 font-display text-6xl font-extrabold text-black/[0.04]">
                01
              </span>

              <div className="relative mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-red text-white shadow-glow">
                <Target size={24} />
              </div>
              <h3 className="font-display text-2xl font-extrabold text-brand-black">
                {m.missionTitle}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-gray-600 md:text-lg">
                {m.missionDesc}
              </p>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="group relative h-full overflow-hidden rounded-3xl bg-brand-black p-8 text-white shadow-lift md:p-10">
              <div className="pointer-events-none absolute inset-0 bg-grid-dark" />
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-brand-red/30 blur-3xl transition-transform duration-500 group-hover:scale-125" />
              <span className="pointer-events-none absolute right-8 top-6 font-display text-6xl font-extrabold text-white/[0.06]">
                02
              </span>

              <div className="relative mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-red text-white shadow-glow">
                <Eye size={24} />
              </div>
              <h3 className="font-display text-2xl font-extrabold">{m.visionTitle}</h3>
              <p className="mt-4 text-base leading-relaxed text-gray-300 md:text-lg">
                {m.visionDesc}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={220}>
          <div className="mt-16 relative overflow-hidden rounded-4xl border border-brand-red/20 bg-brand-black p-8 md:p-12 shadow-lift">
            <div className="pointer-events-none absolute inset-0 bg-grid-dark" />
            <div className="absolute -top-4 -left-4 h-12 w-12 rounded-full bg-brand-red/20 blur-3xl" />
            <div className="relative z-10">
              <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                <span className="h-px w-6 bg-brand-red" />
                {m.objectiveTitle}
              </p>
              <ol className="space-y-3 text-gray-300 leading-relaxed md:text-lg list-decimal list-inside">
                {m.objective.map((item, i) => (
                  <li key={i} className="text-gray-200">
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
