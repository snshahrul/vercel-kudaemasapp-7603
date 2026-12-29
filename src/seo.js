// Per-page SEO tags. Updates the current page title, description, canonical
// URL and Open Graph tags when the route changes.

import { SITE_URL, HOME_SEO, SERVICE_SEO } from "./seo-data";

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

function applySeo({ lang, title, description, image, path, enPath, bmPath }) {
  const imageUrl = `${SITE_URL}${image}`;
  document.title = title;
  setMeta("name", "description", description);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:image", imageUrl);
  setMeta("property", "og:locale", lang === "bm" ? "ms_MY" : "en_MY");
  setMeta("property", "og:locale:alternate", lang === "bm" ? "en_MY" : "ms_MY");
  setMeta("property", "og:url", `${SITE_URL}${path}`);
  setMeta("name", "twitter:card", "summary_large_image");
  setMeta("name", "twitter:title", title);
  setMeta("name", "twitter:description", description);
  setMeta("name", "twitter:image", imageUrl);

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
    image: data.image,
    lang,
    path: `/${lang}/services/${slug}`,
    enPath: `/en/services/${slug}`,
    bmPath: `/bm/services/${slug}`,
  });
}
