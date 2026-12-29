// Shared SEO data. Used by the React app (src/seo.js) and by the build script
// (scripts/generate-service-pages.mjs) that writes static HTML for service pages.

export const SITE_URL = "https://zulhaiqalresources.vercel.app";

export const HOME_SEO = {
  en: {
    title: "ZULHAIQAL RESOURCES — Electrical, Mechanical & Civil Contractor G1 | Kuala Lumpur",
    description:
      "ZULHAIQAL RESOURCES — Bumiputera contractor registered with CIDB G1, KKM & SSM. Specialists in electrical, mechanical and civil works, supply and cleaning services in Kuala Lumpur.",
    image: "/gallery/hero-specialisation.webp",
  },
  bm: {
    title: "ZULHAIQAL RESOURCES — Kontraktor Elektrik, Mekanikal & Sivil G1 | Kuala Lumpur",
    description:
      "ZULHAIQAL RESOURCES — Kontraktor Bumiputera berdaftar CIDB G1, KKM & SSM. Pakar dalam kerja elektrik, mekanikal, sivil, pembekalan dan perkhidmatan pembersihan di Kuala Lumpur.",
    image: "/gallery/hero-specialisation.webp",
  },
};

export const SERVICE_SEO = {
  "electrical-engineering-work": {
    image: "/og/electrical-engineering-work.jpg",
    en: {
      title: "Electrical Engineering Work in Kuala Lumpur | ZULHAIQAL RESOURCES",
      description:
        "Electrical engineering work in Kuala Lumpur: wiring, lighting, circuit breakers, surge protection and preventive maintenance for commercial, industrial and residential buildings.",
    },
    bm: {
      title: "Kerja Kejuruteraan Elektrik di Kuala Lumpur | ZULHAIQAL RESOURCES",
      description:
        "Kerja kejuruteraan elektrik di Kuala Lumpur: pendawaian, lampu, pemutus litar, perlindungan lonjakan dan penyelenggaraan pencegahan untuk bangunan komersial, industri dan kediaman.",
      image: "/og/electrical-engineering-work.jpg",
    },
  },
  "civil-engineering-work": {
    image: "/og/civil-engineering-work.jpg",
    en: {
      title: "Civil Engineering Work in Kuala Lumpur | ZULHAIQAL RESOURCES",
      description:
        "Civil engineering work in Kuala Lumpur: renovation, minor construction, structural repair, tiling, painting, roofing and waterproofing by ZULHAIQAL RESOURCES.",
    },
    bm: {
      title: "Kerja Kejuruteraan Sivil di Kuala Lumpur | ZULHAIQAL RESOURCES",
      description:
        "Kerja kejuruteraan sivil di Kuala Lumpur: ubah suai, pembinaan kecil, pembaikan struktur, jubin, mengecat, bumbung dan kalis air oleh ZULHAIQAL RESOURCES.",
    },
  },
  "mechanical-engineering-work": {
    image: "/og/mechanical-engineering-work.jpg",
    en: {
      title: "Mechanical Engineering Work in Kuala Lumpur | ZULHAIQAL RESOURCES",
      description:
        "Mechanical engineering work in Kuala Lumpur: HVAC, air conditioning, cooling systems, pumps and motor rewinding for industrial and commercial buildings.",
    },
    bm: {
      title: "Kerja Kejuruteraan Mekanikal di Kuala Lumpur | ZULHAIQAL RESOURCES",
      description:
        "Kerja kejuruteraan mekanikal di Kuala Lumpur: HVAC, penyaman udara, sistem penyejukan, pam dan penggulungan semula motor untuk bangunan industri dan komersial.",
    },
  },
  supply: {
    image: "/og/supply.jpg",
    en: {
      title: "Electrical Equipment Supply in Kuala Lumpur | ZULHAIQAL RESOURCES",
      description:
        "Electrical equipment supply in Kuala Lumpur: cables, switches, sockets, lighting, distribution boards and circuit breakers at competitive prices.",
    },
    bm: {
      title: "Pembekalan Peralatan Elektrik di Kuala Lumpur | ZULHAIQAL RESOURCES",
      description:
        "Pembekalan peralatan elektrik di Kuala Lumpur: kabel, suis, soket, lampu, papan agihan dan pemutus litar pada harga yang kompetitif.",
    },
  },
  "cleaning-services": {
    image: "/og/cleaning-services.jpg",
    en: {
      title: "Cleaning Services in Kuala Lumpur | ZULHAIQAL RESOURCES",
      description:
        "Professional cleaning services in Kuala Lumpur: office, industrial and post-construction cleaning, deep cleaning, carpet and glass cleaning.",
    },
    bm: {
      title: "Perkhidmatan Pembersihan di Kuala Lumpur | ZULHAIQAL RESOURCES",
      description:
        "Perkhidmatan pembersihan profesional di Kuala Lumpur: pejabat, industri dan selepas pembinaan, pembersihan menyeluruh, karpet dan kaca.",
    },
  },
};
