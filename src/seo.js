// Per-page SEO tags. Updates the current page title, description, canonical
// URL and Open Graph tags when the route changes.

const SITE_URL = "https://zulhaiqalresources.vercel.app";

const HOME_SEO = {
  en: {
    title: "ZULHAIQAL RESOURCES — Electrical, Mechanical & Civil Contractor G1 | Kuala Lumpur",
    description:
      "ZULHAIQAL RESOURCES — Bumiputera contractor registered with CIDB G1, KKM & SSM. Specialists in electrical, mechanical and civil works, supply and cleaning services in Kuala Lumpur.",
  },
  bm: {
    title: "ZULHAIQAL RESOURCES — Kontraktor Elektrik, Mekanikal & Sivil G1 | Kuala Lumpur",
    description:
      "ZULHAIQAL RESOURCES — Kontraktor Bumiputera berdaftar CIDB G1, KKM & SSM. Pakar dalam kerja elektrik, mekanikal, sivil, pembekalan dan perkhidmatan pembersihan di Kuala Lumpur.",
  },
};

const SERVICE_SEO = {
  "electrical-engineering-work": {
    en: {
      title: "Electrical Engineering Work in Kuala Lumpur | ZULHAIQAL RESOURCES",
      description:
        "Electrical engineering work in Kuala Lumpur: wiring, lighting, circuit breakers, surge protection and preventive maintenance for commercial, industrial and residential buildings.",
    },
    bm: {
      title: "Kerja Kejuruteraan Elektrik di Kuala Lumpur | ZULHAIQAL RESOURCES",
      description:
        "Kerja kejuruteraan elektrik di Kuala Lumpur: pendawaian, lampu, pemutus litar, perlindungan lonjakan dan penyelenggaraan pencegahan untuk bangunan komersial, industri dan kediaman.",
    },
  },
  "civil-engineering-work": {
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

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(hreflang, href) {
  const selector = hreflang
    ? `link[rel="alternate"][hreflang="${hreflang}"]`
    : 'link[rel="canonical"]';
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", hreflang ? "alternate" : "canonical");
    if (hreflang) el.setAttribute("hreflang", hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function applySeo({ lang, title, description, path, enPath, bmPath }) {
  document.title = title;
  setMeta("name", "description", description);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:locale", lang === "bm" ? "ms_MY" : "en_MY");
  setMeta("property", "og:url", `${SITE_URL}${path}`);

  setLink(null, `${SITE_URL}${path}`);
  setLink("en", `${SITE_URL}${enPath}`);
  setLink("ms", `${SITE_URL}${bmPath}`);
  setLink("x-default", `${SITE_URL}${enPath}`);
}

// Apply tags for a home page or a service detail page. Unknown slugs keep the defaults.
export function applyPageSeo(pathname) {
  const match = pathname.match(/^\/(en|bm)(?:\/services\/([^/]+))?\/?$/);
  if (!match) return;

  const lang = match[1];
  const slug = match[2];

  if (!slug) {
    applySeo({
      ...HOME_SEO[lang],
      lang,
      path: `/${lang}`,
      enPath: "/en",
      bmPath: "/bm",
    });
    return;
  }

  const data = SERVICE_SEO[slug];
  if (!data) return;

  applySeo({
    ...data[lang],
    lang,
    path: `/${lang}/services/${slug}`,
    enPath: `/en/services/${slug}`,
    bmPath: `/bm/services/${slug}`,
  });
}
