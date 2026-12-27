import { useParams } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";
import { ArrowLeft, Zap, HardHat, Wrench, Package, Sparkles, Cable } from "lucide-react";

const icons = [Zap, HardHat, Wrench, Package, Sparkles, Cable];

// Detailed scope of work for each service (bilingual)
const SCOPE_DATA = {
  "electrical-wiring": {
    en: {
      title: "Electrical Wiring",
      items: [
        "New service upgrades",
        "Interior lighting design and installation",
        "Recessed lighting",
        "Inspection / Code violations repaired",
        "Fuse to circuit breaker upgrades",
        "240 wiring for dryers, ranges and air conditioners",
        "Attic roof & gable fans",
        "New circuit wiring and outlets",
        "Hot tubs / Spas",
        "Exhaust fans and electric heating",
        "Whole house surge protection",
        "Remodel and custom home additions",
        "GFCI Receptacles",
        "Custom lighting controls / dimmers",
        "Motion sensors / Security lights",
        "Telephone and cable repairs",
        "Tele-data wiring",
        "Surge suppressors and lightning arrestors",
        "Preventative maintenance",
      ],
    },
    bm: {
      title: "Pendawaian Elektrik",
      items: [
        "Naik taraf perkhidmatan baharu",
        "Rekabesan dan pemasangan penangga lampu dalaman",
        "Lampu reses",
        "Pemeriksaan / pelanggaran kod diperbaiki",
        "Naik taraf pelunguz kepada pemutus litar",
        "Pendawaian 240 untuk penyerang, renge dan penyenyah udara",
        "Fan atap & gable loteng",
        "Pendawaian litar baharu dan soket keluar",
        "Kolam air panas / Spa",
        "Fan sisa dan pemanas elektrik",
        "Perlindungan luncutan keseluruhan rumah",
        "Renovasi dan tambahan rumah custom",
        "Resep GFCI",
        "Kawalan lampu custom / pemeram",
        "Sensor gerak / lampu selamatan",
        "Pem telefon dan kabel",
        "Pendawaian tele-data",
        "Penindas luncutan dan penangkap petir",
        "Penyelenggaran pencegahan",
      ],
    },
  },
  "electrical-work": {
    en: {
      title: "Electrical Work",
      items: [
        "New service upgrades",
        "Interior lighting design and installation",
        "Recessed lighting",
        "Inspection / Code violations repaired",
        "Fuse to circuit breaker upgrades",
        "240 wiring for dryers, ranges and air conditioners",
        "Attic roof & gable fans",
        "New circuit wiring and outlets",
        "Hot tubs / Spas",
        "Exhaust fans and electric heating",
        "Whole house surge protection",
        "Remodel and custom home additions",
        "GFCI Receptacles",
        "Custom lighting controls / dimmers",
        "Motion sensors / Security lights",
        "Telephone and cable repairs",
        "Tele-data wiring",
        "Surge suppressors and lightning arrestors",
        "Preventative maintenance",
      ],
    },
    bm: {
      title: "Kerja Elektrik",
      items: [
        "Naik taraf perkhidmatan baharu",
        "Rekabesan dan pemasangan penangga lampu dalaman",
        "Lampu reses",
        "Pemeriksaan / pelanggaran kod diperbaiki",
        "Naik taraf pelunguz kepada pemutus litar",
        "Pendawaian 240 untuk penyerang, renge dan penyenyah udara",
        "Fan atap & gable loteng",
        "Pendawaian litar baharu dan soket keluar",
        "Kolam air panas / Spa",
        "Fan sisa dan pemanas elektrik",
        "Perlindungan luncutan keseluruhan rumah",
        "Renovasi dan tambahan rumah custom",
        "Resep GFCI",
        "Kawalan lampu custom / pemeram",
        "Sensor gerak / lampu selamatan",
        "Pem telefon dan kabel",
        "Pendawaian tele-data",
        "Penindas luncutan dan penangkap petir",
        "Penyelenggaran pencegahan",
      ],
    },
  },
  "civil-works": {
    en: {
      title: "Civil Works",
      items: [
        "Renovation and minor construction works",
        "Structural maintenance and repair",
        "Concrete works and hacking",
        "Ceiling and partition installation",
        "Tiling and flooring works",
        "Painting and plastering",
        "Roofing and waterproofing",
        "Door and window replacement",
        "General building maintenance",
      ],
    },
    bm: {
      title: "Kerja Sivil",
      items: [
        "Kerja ubah suai dan pembinaan kecil",
        "Penyelenggaraan dan pembaikan struktur",
        "Kerja konkrit dan pembajakan",
        "Pemasangan lanjuk dan peminat",
        "Kerja tegla dan lantai",
        "Pengecatan dan pengeplosan",
        "Atap dan pengedaran air",
        "Pergantian pinting dan tingkap",
        "Penyelenggaran bangunan am",
      ],
    },
  },
  "mechanical-engineering-work": {
    en: {
      title: "Mechanical Engineering Work",
      items: [
        "Industrial, Commercial and Residential Ventilation & HVAC Repair, Installation & Maintenance Services",
        "Industrial, Commercial and Residential Air Conditioning Repair, Installation, Replacement & Maintenance Services",
        "Industrial, commercial and Residential Cooling Systems Repair, Installation, Replacement & Maintenance Services",
        "Industrial, commercial building pump & motor rewinding, installation, replacement & maintenance services.",
      ],
    },
    bm: {
      title: "Kerja Kejuruteraan Mekanikal",
      items: [
        "Perkhidmatan Penyelenggaraan, Pemasangan & Baiduri Ventilasi & HVAC Industri, Komersial & Kediaman",
        "Perkhidmatan Baiduri, Pemasangan, Pergantian & Penyelenggaraan Sistem Udara Sejuk Industri, Komersial & Kediaman",
        "Perkhidmatan Baiduri, Pemasangan, Pergantian & Penyelenggaraan Sistem Pendingin Industri, Komersial & Kediaman",
        "Perkhidmatan Penyinggaran, Pemasangan, Pergantian & Penyelenggaraan Pompa & Motor Bangunan Komersil & Industri.",
      ],
    },
  },
  mechanical: {
    en: {
      title: "Mechanical",
      items: [
        "Installation of mechanical systems",
        "HVAC system maintenance",
        "Pump and motor servicing",
        "Ventilation and exhaust systems",
        "Industrial machinery maintenance",
        "Mechanical equipment repair",
        "Preventative maintenance programmes",
      ],
    },
    bm: {
      title: "Mekanikal",
      items: [
        "Pemasangan sistem mekanikal",
        "Penyelenggaraan sistem HVAC",
        "Servis pompa dan motor",
        "Sistem ventilasi dan pengap",
        "Penyelenggaraan mesin industri",
        "Pemerkataan peralatan mekanikal",
        "Program penyelenggaran pencegahan",
      ],
    },
  },
  supply: {
    en: {
      title: "Supply",
      items: [
        "Electrical equipment supply",
        "Cables and wiring accessories",
        "Switches and sockets",
        "Lighting fixtures and lamps",
        "Distribution boards and panels",
        "Circuit breakers and protective devices",
        "Industrial electrical materials",
      ],
    },
    bm: {
      title: "Pembekalan",
      items: [
        "Perbekalan peralatan elektrik",
        "Kabel dan aksesori pendawaian",
        "Suis dan soket",
        "Peralatan penangga lampu",
        "Papan dan panel pengedaran",
        "Pemutus litar dan perlindungan",
        "Bahan elektrik industri",
      ],
    },
  },
  "cleaning-services": {
    en: {
      title: "Cleaning Services",
      items: [
        "Commercial office cleaning",
        "Industrial facility cleaning",
        "Post-construction cleaning",
        "Deep cleaning and sanitisation",
        "Carpet and upholstery cleaning",
        "Window and glass cleaning",
        "Regular maintenance cleaning",
      ],
    },
    bm: {
      title: "Perkhidmatan Pembersihan",
      items: [
        "Pembersihan pejabat komersial",
        "Pembersihan fasiliti industri",
        "Pembersihan selepas pembinaan",
        "Pembersihan dalam dan sanitasi",
        "Pembersihan karpet dan tisu penutup duduk",
        "Pembersihan tingkap dan kaca",
        "Penyelenggaraan pembersihan biasa",
      ],
    },
  },
  "electrical-equipment": {
    en: {
      title: "Electrical Equipment & Accessories",
      items: [
        "Switchgear and control panels",
        "Cables, wires and conduits",
        "Lighting products and fittings",
        "Sockets, switches and outlets",
        "Circuit protection devices",
        "Electrical testing tools",
        "Industrial electrical components",
      ],
    },
    bm: {
      title: "Perkakas & Aksesori Elektrik",
      items: [
        "Peranti pemutus dan panel kawalan",
        "Kabel, wayar dan salur",
        "Produk dan pemasangan penangga lampu",
        "Soket, suis dan soket keluar",
        "Perlindungan litar",
        "Alat ujian elektrik",
        "Komponen elektrik industri",
      ],
    },
  },
};

export default function ServiceDetail() {
  const { service } = useParams();
  const { t, lang } = useLanguage();
  const data = SCOPE_DATA[service];
  const iconIndex = ["electrical-work", "civil-works", "mechanical-engineering-work", "mechanical", "supply", "cleaning-services", "electrical-equipment"].indexOf(service);
  const Icon = icons[Math.max(0, iconIndex)];

  if (!data) {
    return (
      <section className="bg-brand-cream section-pad">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="section-title">Service Not Found</h2>
            <p className="section-lead">The service page you are looking for does not exist.</p>
          </Reveal>
        </div>
      </section>
    );
  }

  const c = data[lang];

  return (
    <section className="relative overflow-hidden bg-brand-cream section-pad">
      <div className="pointer-events-none absolute inset-0 bg-grid-light" />
      <div className="container-x relative">
        <div className="mb-8 flex items-center gap-2">
          <button
            onClick={() => window.history.back()}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/20 bg-white text-brand-black hover:bg-brand-red hover:text-white transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red text-white shadow-glow">
            <Icon size={20} />
          </div>
          <h2 className="ml-3 font-display text-2xl font-extrabold text-brand-black md:text-3xl">
            {c.title}
          </h2>
        </div>

        <Reveal className="mx-auto max-w-3xl">
          <p className="eyebrow-center text-brand-red">
            Scope of Work
          </p>
          <h2 className="mt-2 section-title">{`Detailed Scope — ${c.title}`}</h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Below is the full scope of work covered under {c.title} services by ZULHAIQAL RESOURCES.
          </p>
        </Reveal>

        {service === "electrical-wiring" || service === "electrical-work" ? (
          <div className="mt-12 grid gap-8 lg:grid-cols-2 items-start">
            <div className="relative h-[500px] rounded-4xl overflow-hidden border border-brand-sand bg-white shadow-soft">
              <img
                src="/gallery/electrical.jpg"
                alt="Electrical wiring work"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <div className="space-y-3">
              <ul className="list-disc list-inside space-y-3 text-gray-600 leading-relaxed">
                {c.items.map((item, i) => (
                  <li key={i} className="text-base">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="mt-12 max-w-2xl space-y-3">
            <ul className="list-disc list-inside space-y-3 text-gray-600 leading-relaxed">
              {c.items.map((item, i) => (
                <li key={i} className="text-base">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
