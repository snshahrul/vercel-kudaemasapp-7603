// After `vite build`, write one static HTML file per service page (EN and BM).
// Social bots do not run JavaScript, so each page gets its own title, description
// and image in the HTML head. Normal visitors still boot the same React app.

import fs from "node:fs";
import path from "node:path";
import { SITE_URL, SERVICE_SEO } from "../src/seo-data.js";

const distDir = path.resolve("dist");
const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function replaceOnce(html, regex, replacement, label) {
  if (!regex.test(html)) {
    throw new Error(`Template tag not found: ${label}`);
  }
  return html.replace(regex, () => replacement);
}

function buildPage(slug, lang) {
  const data = SERVICE_SEO[slug];
  const seo = data[lang];
  const title = esc(seo.title);
  const description = esc(seo.description);
  const image = esc(`${SITE_URL}${data.image}`);
  const pageUrl = esc(`${SITE_URL}/${lang}/services/${slug}`);
  const enUrl = esc(`${SITE_URL}/en/services/${slug}`);
  const bmUrl = esc(`${SITE_URL}/bm/services/${slug}`);
  const locale = lang === "bm" ? "ms_MY" : "en_MY";
  const altLocale = lang === "bm" ? "en_MY" : "ms_MY";

  let html = template;

  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`, "title");
  html = replaceOnce(
    html,
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${description}" />`,
    "description"
  );
  html = replaceOnce(
    html,
    /<link rel="alternate" hreflang="en" href="[^"]*" \/>/,
    `<link rel="alternate" hreflang="en" href="${enUrl}" />`,
    "hreflang en"
  );
  html = replaceOnce(
    html,
    /<link rel="alternate" hreflang="ms" href="[^"]*" \/>/,
    `<link rel="alternate" hreflang="ms" href="${bmUrl}" />`,
    "hreflang ms"
  );
  html = replaceOnce(
    html,
    /<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/,
    `<link rel="alternate" hreflang="x-default" href="${enUrl}" />`,
    "hreflang x-default"
  );
  html = replaceOnce(
    html,
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${pageUrl}" />`,
    "canonical"
  );
  html = replaceOnce(
    html,
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${title}" />`,
    "og:title"
  );
  html = replaceOnce(
    html,
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${description}" />`,
    "og:description"
  );
  html = replaceOnce(
    html,
    /<meta property="og:image" content="[^"]*" \/>/,
    [
      `<meta property="og:image" content="${image}" />`,
      `<meta property="og:image:type" content="image/jpeg" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="${title}" />`,
    ].join("\n    "),
    "og:image"
  );
  html = replaceOnce(
    html,
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${pageUrl}" />`,
    "og:url"
  );
  html = replaceOnce(
    html,
    /<meta property="og:locale" content="[^"]*" \/>/,
    `<meta property="og:locale" content="${locale}" />`,
    "og:locale"
  );
  html = replaceOnce(
    html,
    /<meta property="og:locale:alternate" content="[^"]*" \/>/,
    `<meta property="og:locale:alternate" content="${altLocale}" />`,
    "og:locale:alternate"
  );

  // Twitter / X card tags and page-specific structured data.
  const extra = [
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ].join("\n    ");
  html = replaceOnce(html, /<\/head>/, `    ${extra}\n  </head>`, "</head>");

  return html;
}

let count = 0;
for (const slug of Object.keys(SERVICE_SEO)) {
  for (const lang of ["en", "bm"]) {
    const outDir = path.join(distDir, lang, "services", slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "index.html"), buildPage(slug, lang));
    count += 1;
  }
}
console.log(`Generated ${count} static service pages with their own social tags.`);
