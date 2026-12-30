import { Link, useParams } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";
import { ArrowLeft, Zap, HardHat, Wrench, Package, Sparkles, Cable, MessageCircle } from "lucide-react";

const icons = [Zap, HardHat, Wrench, Package, Sparkles, Cable];

// Detailed scope of work for each service (bilingual)
const SCOPE_DATA = {
  "electrical-engineering-work": {
    en: {
      title: "Electrical Engineering Work",
      items: [
        "New service upgrades",
        "Interior lighting design and installation",
        "Recessed lighting",
        "Inspection / code violation repairs",
        "Fuse to circuit breaker upgrades",
        "240V wiring for dryers, ranges and air conditioners",
        "Attic, roof and gable fans",
        "New circuit wiring and outlets",
        "Hot tubs / spas",
        "Exhaust fans and electric heating",
        "Whole-house surge protection",
        "Remodelling and custom home additions",
        "GFCI receptacles",
        "Custom lighting controls / dimmers",
        "Motion sensors / security lights",
        "Telephone and cable repairs",
        "Tele-data wiring",
        "Surge suppressors and lightning arrestors",
        "Preventive maintenance",
      ],
    },
    bm: {
      title: "Kerja Kejuruteraan Elektrik",
      items: [
        "Naik taraf perkhidmatan baharu",
        "Reka bentuk dan pemasangan lampu dalaman",
        "Lampu tersembunyi (recessed)",
        "Pemeriksaan / pembaikan pelanggaran kod",
        "Naik taraf fius kepada pemutus litar",
        "Pendawaian 240V untuk pengering, dapur dan penyaman udara",
        "Kipas loteng, bumbung dan gable",
        "Pendawaian litar baharu dan soket keluar",
        "Tab mandi panas / spa",
        "Kipas ekzos dan pemanas elektrik",
        "Perlindungan lonjakan seluruh rumah",
        "Kerja ubah suai dan tambahan rumah tersuai",
        "Soket GFCI",
        "Kawalan lampu tersuai / peredup",
        "Sensor gerakan / lampu keselamatan",
        "Pembaikan telefon dan kabel",
        "Pendawaian tele-data",
        "Penahan lonjakan dan penangkap kilat",
        "Penyelenggaraan pencegahan",
      ],
    },
  },
  "civil-engineering-work": {
    en: {
      title: "Civil Engineering Work",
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
      title: "Kerja Kejuruteraan Sivil",
      items: [
        "Kerja ubah suai dan pembinaan kecil",
        "Penyelenggaraan dan pembaikan struktur",
        "Kerja konkrit dan kerja pecah (hacking)",
        "Pemasangan siling dan partition",
        "Kerja jubin dan lantai",
        "Kerja mengecat dan melepa",
        "Kerja bumbung dan kalis air",
        "Penggantian pintu dan tingkap",
        "Penyelenggaraan am bangunan",
      ],
    },
  },
  "mechanical-engineering-work": {
    en: {
      title: "Mechanical Engineering Work",
      items: [
        "Industrial, Commercial and Residential Ventilation & HVAC Repair, Installation & Maintenance Services",
        "Industrial, Commercial and Residential Air Conditioning Repair, Installation, Replacement & Maintenance Services",
        "Industrial, Commercial and Residential Cooling Systems Repair, Installation, Replacement & Maintenance Services",
        "Industrial and Commercial Building Pump & Motor Rewinding, Installation, Replacement & Maintenance Services",
      ],
    },
    bm: {
      title: "Kerja Kejuruteraan Mekanikal",
      items: [
        "Perkhidmatan Pembaikan, Pemasangan & Penyelenggaraan Pengudaraan & HVAC Industri, Komersial & Kediaman",
        "Perkhidmatan Pembaikan, Pemasangan, Penggantian & Penyelenggaraan Penyaman Udara Industri, Komersial & Kediaman",
        "Perkhidmatan Pembaikan, Pemasangan, Penggantian & Penyelenggaraan Sistem Penyejukan Industri, Komersial & Kediaman",
        "Perkhidmatan Penggulungan Semula, Pemasangan, Penggantian & Penyelenggaraan Pam & Motor Bangunan Komersial & Industri",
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
        "Pembekalan peralatan elektrik",
        "Kabel dan aksesori pendawaian",
        "Suis dan soket",
        "Kelengkapan lampu dan lampu",
        "Papan agihan dan panel",
        "Pemutus litar dan peranti perlindungan",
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
        "Pembersihan menyeluruh dan sanitasi",
        "Pembersihan karpet dan upholsteri",
        "Pembersihan tingkap dan kaca",
        "Pembersihan penyelenggaraan berkala",
      ],
    },
  },
  "electrical-equipment-accessories": {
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

// Service slugs in card order. Services.jsx builds the slug from the English title.
const SERVICE_KEYS = [
  "electrical-engineering-work",
  "civil-engineering-work",
  "mechanical-engineering-work",
  "supply",
  "cleaning-services",
  "electrical-equipment-accessories",
];

// Side photos for some detail pages. "left" puts the photo before the list on mobile.
const SERVICE_PHOTOS = {
  "electrical-engineering-work": [
    { src: "/gallery/electrical-work.jpg", alt: "Electrician working on a distribution panel", side: "left", height: "h-[500px]" },
  ],
  "civil-engineering-work": [
    { src: "/gallery/re1.jpeg", alt: "Civil renovation work", side: "right", height: "h-[320px]" },
    { src: "/gallery/re2.jpeg", alt: "Interior renovation work", side: "right", height: "h-[320px]" },
  ],
  "mechanical-engineering-work": [
    { src: "/gallery/mechanical-hvac.jpg", alt: "Air conditioning units on a rooftop", side: "right", height: "h-[320px]" },
    { src: "/gallery/mechanical-pump.jpg", alt: "Pump and motor maintenance", side: "right", height: "h-[320px]" },
  ],
  supply: [
    { src: "/gallery/electrical-supplies.jpg", alt: "Electrical supplies: cables, breakers, switches and sockets", side: "right", height: "h-[320px]" },
    { src: "/gallery/electrical-tools.jpg", alt: "Electrical supply: multimeter, cable and distribution board", side: "right", height: "h-[320px]" },
  ],
  "cleaning-services": [
    { src: "/gallery/cleaning-office.jpg", alt: "Office glass cleaning", side: "right", height: "h-[320px]" },
    { src: "/gallery/cleaning-facility.jpg", alt: "Warehouse floor cleaning", side: "right", height: "h-[320px]" },
  ],
};

const WHATSAPP_NUMBER = "60173670403";

export default function ServiceDetail() {
  const { service } = useParams();
  const { t, lang } = useLanguage();
  const base = lang === "bm" ? "/bm" : "/en";
  const data = SCOPE_DATA[service];
  const Icon = icons[Math.max(0, SERVICE_KEYS.indexOf(service))];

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
  const photos = SERVICE_PHOTOS[service] || [];
  const leftPhotos = photos.filter((p) => p.side === "left");
  const rightPhotos = photos.filter((p) => p.side === "right");
  const waMessage = encodeURIComponent(t.whatsapp.serviceMessage.replace("{service}", c.title));
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`;

  const renderPhotos = (list) =>
    list.length > 0 && (
      <div className="space-y-4">
        {list.map((photo, idx) => (
          <div key={idx} className={`relative ${photo.height} rounded-4xl overflow-hidden border border-brand-sand bg-white shadow-soft`}>
            <img
              src={photo.src}
              alt={photo.alt}
              className="absolute inset-0 w-full h-full object-cover"
             decoding="async" />
          </div>
        ))}
      </div>
    );

  return (
    <section className="relative overflow-hidden bg-brand-cream section-pad">
      <div className="pointer-events-none absolute inset-0 bg-grid-light" />
      <div className="container-x relative">
        <div className="mb-8 flex items-center gap-2">
          <Link
            to={`${base}#services`}
            aria-label={lang === "bm" ? "Kembali ke Perkhidmatan" : "Back to Services"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/20 bg-white text-brand-black hover:bg-brand-red hover:text-white transition-colors"
          >
            <ArrowLeft size={18} />
          </Link>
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

        <div className={`mt-12 ${photos.length ? "grid gap-8 lg:grid-cols-2 items-start" : "max-w-2xl"}`}>
          {renderPhotos(leftPhotos)}
          <div className="space-y-3">
            <ul className="list-disc list-inside space-y-3 text-gray-600 leading-relaxed">
              {c.items.map((item, i) => (
                <li key={i} className="text-base">
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6 w-full sm:w-auto"
            >
              <MessageCircle size={18} /> {t.whatsapp.serviceLabel}
            </a>
          </div>
          {renderPhotos(rightPhotos)}
        </div>
      </div>
    </section>
  );
}
