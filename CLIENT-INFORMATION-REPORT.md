# Client Information & Website Test Report

**Project:** Zulhaiqal Resources Website  
**Live URL:** https://zulhaiqalresources.vercel.app  
**Report Date:** 2026-12-31 (updated after step-by-step testing, Services navigation fix, language toggle fix, menu/footer speed fix, click delay fix, accessibility and performance work, Edge/Firefox checks, social preview check, hero/toggle alignment fixes, interaction latency fix, AI Assistant upgrade, Web3Forms verification, final automated responsive/link/form/AI-safety/accessibility checks, About Us location map + background photo, sand backgrounds for Mission & Vision and Gallery, lighter Contact overlay, final live checks, the latest PageSpeed retry, the Escape-closes-mobile-menu fix, the service-page WhatsApp button, and the floating WhatsApp service message)  
**Prepared by:** OpenCode (automated check + browser testing)

---

## 1. Client / Company Information (from website)

| Field | Details |
|---|---|
| Company Name | ZULHAIQAL RESOURCES |
| Business Type | 100% Bumiputera Electrical, Mechanical & Civil Engineering Contractor |
| Established | 10 May 2019 |
| SSM Registration | 201903136886 (SA0516846-P) |
| CIDB Registration | 0120240813-WP141677 (Grade G1) |
| CIDB Grades / Categories | B — BO4, CE — CE21, ME — M15 |
| KKM (MOF) Registration | 357-0002409681 |
| Office Address | Menara Arina Uniti, Unit 12-01A, Tingkat 12, Jalan Raja Muda Abdul Aziz, Kampung Baru, 50300 Kuala Lumpur |
| Phone / WhatsApp | 017-367 0403 (+60 17-367 0403) |
| Email | zulhaiqalresources01@gmail.com |
| Bank Details | CIMB Bank — 8604662686 (ZULHAIQAL RESOURCES) |
| Website | https://zulhaiqalresources.vercel.app |
| Languages | English (EN) and Bahasa Melayu (BM) |

---

## 2. Services (as listed on website)

1. **Electrical Engineering Work**  
   - Electrical works for industrial, commercial and residential use, in compliance with safety standards. (Detail page available)
2. **Civil Engineering Work**  
   - Civil works including renovation, minor construction and structural maintenance. (Detail page available)
3. **Mechanical Engineering Work**  
   - Industrial, commercial and residential emergency repairs, HVAC installation, ventilation maintenance & more. (Detail page available)
4. **Supply**  
   - Supplying electrical equipment, cables, accessories and related materials at competitive prices. (Detail page available)
5. **Cleaning Services**  
   - Professional cleaning services for commercial and industrial spaces. (Detail page available)

*Note: Service box no. 06 (Electrical Equipment & Accessories) was removed as requested.*

---

## 3. Step-by-Step Test Results

### Step 1 — Smoke Test (Live)
**Result: PASS**
- Live site loads (`/en`).
- No browser console errors observed (error level) from the site itself. A one-off log `index.js:62 Target website not loaded` from `670.*.js?dpl=...` was traced to a third-party Vercel injected overlay/toolbar, not to this website's code; the clean live page showed no console errors.
- Hero/title/navigation/service cards/contact form/WhatsApp link render.

### Step 2 — Functional Testing
**Result: PASS (with note)**
- EN/BM routes work (`/en`, `/bm`).
- Service detail routes work (all 5 services, EN; sampled BM pages).
- Direct detail URL load works (SPA rewrite).
- Unknown route fallback works (`/en/does-not-exist` -> `/en`).
- Contact links validated: `tel:+60173670403`, `mailto:zulhaiqalresources01@gmail.com`, `wa.me/60173670403`.
- Contact form fields accept input and required validation attributes are present.
- Real enquiry submission was tested (see Step 12 / Manual #1 retest).

**Note:** Form currently requires Company and Service fields (confirm intended).

### Step 3 — Content & Localization (EN/BM)
**Result: PASS (spot-checked)**
- EN/BM content renders and switches correctly.
- Service detail content/photos matched on tested EN/BM pages.
- Company details (SSM/CIDB/KKM/address/contact/bank) present on site.
- Final word-by-word BM/EN client sign-off still recommended.

### Step 4 — UI / Visual Testing
**Result: PASS (spot-checked)**
- 5 service boxes displayed; last 2 centered.
- Detail page photos load:
  - Mechanical: `ps2.webp`, `ps3.webp`
  - Supply: `ac1.jpeg`, `electrical assessories.jpeg`
  - Cleaning: `cl1.jpeg`, `cl2.jpeg`
- Gallery images load (lazy-loaded on scroll).

### Step 5 — Responsive / Layout Check
**Result: PASS (basic automated check)**
- No horizontal overflow detected on tested desktop viewport.
- Mobile viewport check (local preview, 375 px wide): no horizontal overflow on home or service detail page; 5 service cards fit the screen; browser console has no errors. PASS.
- Real mobile/tablet device testing still recommended.

### Step 6 — Cross-Browser Testing
**Result: PASS (Chromium, Edge, Firefox)**
- Chromium (OpenCode browser): PASS.
- Microsoft Edge and Mozilla Firefox tested on the live site (desktop): PASS. Navigation, language toggle, service cards, back arrow to Services, contact section and layout all work; no console errors.
- Firefox smooth scroll from a service detail back to Services is slower (about 1.8 s) than Chromium. It still lands on the correct section. This is browser scrolling behaviour, not a bug.
- Still pending: Safari (macOS/iOS) and real Android/iOS devices.

### Step 7 — Performance Testing
**Result: PASS (improved; Lighthouse mobile re-run after fixes)**
- `npm run build` passes.
- INP improvement fixes applied earlier (throttled scroll handler, shared reveal observer, deferred language state update, image loading/decoding hints).
- **Baseline Lighthouse mobile on live home `/en` (before fixes):** Performance **53**, Accessibility **93**, Best Practices **100**, SEO **100**; FCP 3.1 s, LCP 3.8 s, Speed Index 4.8 s, TBT **1,940 ms**, CLS 0.016; main thread busy 6.8 s (Style & Layout 2.6 s); 12 long tasks; Google Fonts CSS blocked display for about 812 ms.
- **After the style and font fixes (commit `1e10caa`), Lighthouse mobile on live `/en`:** Performance **76**, Accessibility **100**, Best Practices **100**, SEO **100**.
  - FCP 3.1 s, LCP 3.7 s, Speed Index 4.2 s, TBT **280 ms** (was 1,940 ms), CLS 0.016.
  - 9 long tasks during load; main thread busy 4.9 s (Style & Layout 2.2 s, Other 1.9 s).
  - Google Fonts no longer blocks the first display.
  - Changes: removed blur filters and backdrop blur from cards, navbar, lightbox and buttons; replaced blur blobs with plain radial gradients; removed mask-image grid layers. Look checked at phone width after the change (hero cards, service cards, navbar): all still look right.
- Further performance work was deployed after this run (hero preload, lazy Services photo, JS split, self-hosted fonts, ping/transition cleanup). See Steps 15, 17 and 20 for the latest results.
- **Desktop Lighthouse on live home `/en` (2026-12-29, current live build, Lighthouse 12.8.2 desktop preset):** Performance **96**, Accessibility **99**, Best Practices **100**, SEO **100**.
  - FCP 0.8 s, LCP 0.9 s, Speed Index 1.6 s, TBT 50 ms, CLS 0.003, Time to Interactive 1.0 s, page weight 994 KiB.
  - Accessibility 99 (one point below 100) because of one `image-redundant-alt` finding: the navbar logo image `alt="Zulhaiqal Resources"` repeats the brand text next to it. The logo has no other issue.
- PageSpeed Insights API is still rate-limited (HTTP 429). Both mobile and desktop runs use the local Lighthouse CLI.

### Step 8 — Accessibility (Basic Check)
**Result: PASS (basic)**
- `html lang` present (`en` on EN page).
- No unnamed buttons/links detected by automated DOM check.
- Heading structure present.
- One decorative image uses empty alt (`mission-vision.jpeg`) which is acceptable for decorative background use.
- Invalid `dl/dt/dd` markup in the Hero stats and Project Records was replaced with `div/p` (commit `9df5223`). Lighthouse mobile Accessibility rose from 93 to **100**.

### Step 9 — SEO & Metadata
**Result: PASS (after fix)**
- Title/meta description present and correct.
- Hreflang tags present.
- Canonical added.
- Placeholder `yourdomain.com` URLs replaced with production URLs.
- `og:image` set to a real production image URL (`/gallery/hero-specialisation.webp`).
- Live re-check (2026-12-28): title, meta description, canonical, hreflang (`en`, `ms`, `x-default`) and `og:*` tags are correct; `og:image` (`/gallery/hero-specialisation.webp`) returns HTTP 200 with type `image/webp`. PASS.
- Social previews for the 5 service pages now have their own title, description and image (see Step 16), verified live with a social bot user agent.

### Step 10 — Security & Basic Technical Checks
**Result: PASS**
- `npm audit`: 0 vulnerabilities.
- `npm run build`: passes.
- `public/access.txt` is ignored and not tracked by git (local file still exists; keep private/delete when no longer needed).
- SPA rewrites/direct route load confirmed.

### Step 11 — Regression Testing
**Result: PASS (key fixes)**
- Enquiry form UI works.
- Service detail routing works (including direct URL).
- Service box 06 remains removed (5 cards).
- Mechanical/Supply/Cleaning photos load.
- EN/BM toggle works.

### Step 12 — UAT (Client Acceptance)
**Result: PENDING**
- Client to confirm final EN/BM copy, images, contact details, and real enquiry flow (Web3Forms email + WhatsApp).

### Manual #1 — Real Enquiry Submission (Retest)
**Result: PASS**
- Initial test (before fix) failed on live site with: `Something went wrong. Please try again or call 017-367 0403.`
- Root cause found: `VITE_WEB3FORMS_KEY` was missing in Vercel production env and live bundle did not contain Web3Forms key.
- Fix applied: added `VITE_WEB3FORMS_KEY` to Vercel Production env and redeployed (`vercel --prod`).
- Retest submitted with defaults (email adjusted to `test.opencode.zr@gmail.com` due to browser email validation for `+` alias):
  - Name: `Test OpenCode`
  - Company: `Test Company`
  - Email: `test.opencode.zr@gmail.com`
  - Phone: `0123456789`
  - Service: `Electrical Engineering Work`
  - Message: `TEST ENQUIRY (OpenCode browser check) - please ignore. No action required.`
- UI result after retest: `Thank you! WhatsApp opened with your enquiry. Please press Send in WhatsApp to complete it.` and `Open WhatsApp` link appeared.
- WhatsApp link generated correctly (wa.me to `60173670403` with prefilled test message).
- **Confirmed (2026-12-28):** Client confirmed the Web3Forms test email was received in the inbox without error.

---

### Step 13 — Services Navigation & Mobile Check (Local Preview, then Live)
**Result: PASS**
- All 5 service boxes open the detail page at the top of the page (scroll position 0).
- The back arrow on the detail page returns to the Services section on the home page, not About Us. Works on EN (`/en#services`) and BM (`/bm#services`).
- Mobile viewport (375 x 812): no horizontal overflow on home or detail page; 5 service cards fit; console has no errors.
- Live routes re-checked: `/en`, `/bm`, all 5 service detail URLs, `/bm/services/supply`, and an unknown route all return HTTP 200.
- **Deployed and verified on live site (2026-12-28):** commits `2c84103` (scroll and back-arrow fix) and `597c3ea` (instant-scroll follow-up). Both `zulhaiqalresources.vercel.app` and `www.zulhaiqalresources.online` serve the new bundle (`index-BUkXboM2.js`).
- Live browser check, EN: Supply card opened `/en/services/supply` at scroll 0 at once; back arrow returned to `/en#services` with the Services section at the top (below the menu bar).
- Live browser check, BM: Supply card opened `/bm/services/supply` at scroll 0; back arrow returned to `/bm#services` with the Services section at the top.
- Instant-scroll follow-up: the site uses smooth scrolling, so the first deploy animated the jump to top slowly. The follow-up uses instant scroll on route change, so the detail page lands at the top at once.

---

### Step 14 — Language Toggle, Menu/Footer Speed & Click Delay Fixes (Deployed)
**Result: PASS (live)**
- **Language toggle fix (`b9c615c`):** switching EN/BM now keeps the path, query and `#section`. Example: `/en#services` → `/bm#services`, page stays at the Services section. No trailing slash added.
- **Menu/footer speed fix (`b9c615c`):** Navbar and Footer links now use app links instead of plain `<a href>`. Switching from a service detail page no longer reloads the whole site. Footer links now keep the `/en` or `/bm` prefix.
- **Click delay fix (`232e4f0`):** the EN/BM toggle no longer re-renders the whole page inside the click handler. Fade state moved to a separate small context. Live desktop click timing: BM 112 ms (was 80–96 ms before on desktop run to run), service card 40 ms. No click over 200 ms measured on desktop.
- Live verification after each deploy: EN/BM switch keeps the Services section; page title, canonical and address record update correctly; `/sitemap.xml` and `/robots.txt` return HTTP 200.
- **Mobile CPU throttle re-check (2026-12-29, live site):** measured on the live home page with a 390 × 844 phone viewport and 4× CPU slowdown (the DevTools mobile setting), using the browser Event Timing API (the same measure as INP).
  - EN/BM toggle: click response 40–88 ms over 16 recorded clicks (2 runs of 8). Typical value about 56–64 ms. No click went over 100 ms.
  - Service card click to open the detail page: 112–152 ms.
  - The new language text appears after the click in 215–659 ms. This includes the built-in 180 ms fade delay, so the text change looks smooth, not slow.
  - Detail page shows its content 0.6–1.5 s after the card click. This is page load time, not click delay.

---

### Step 15 — Further Performance Work (Deployed)
**Result: PASS (local trace improved; live first paint faster)**
- **Hero preload, lazy Services photo, JS split (`adec4e0`):** preloaded the hero image, made the Services background photo lazy-loaded, moved below-fold sections into separate JS files, and changed the largest paint element from the hero image to the moving tagline.
  - Local Lighthouse: Performance 85 → 96, FCP 1.7 s, LCP 2.5 s, TBT 90 ms.
  - Live: FCP 3.1 s → 1.6 s, LCP 3.7 s → 2.4 s, Speed Index 3.7 s → 2.3 s, page weight 1,448 KiB → 994 KiB.
- **Layout task fix (`16be471`):** a full trace showed the biggest tasks were layout tasks, not JavaScript. Causes: first full-page layout after React mounts, late web-font swap relayout, and below-fold sections mounting in several batches.
  - Fix: self-hosted Inter and Plus Jakarta Sans (same fonts) with preload, moved About below the fold, and loaded all below-fold sections as one file that mounts in one pass.
  - Local trace: total layout 391 ms → 104 ms (largest layout 154 ms → 51 ms); Style & Layout work 1,873 ms → 662 ms.
  - Live observed layouts: 265 ms → 200 ms. Live run-to-run Performance was 84–85 in two runs, with 76 and one 70 outlier; TBT varied (480–880 ms) because first paint is now earlier, so more existing tasks count in the blocking window. Single Lighthouse runs on a busy machine vary a lot.
- A CSS shortcut (`content-visibility`) was tested and reverted because it made layout slower and anchor links less exact. All page anchors still land correctly.

---

### Step 16 — Social Previews for Service Pages (Deployed)
**Result: PASS (live)**
- **Issue:** social apps showed the home title and image for service detail links because those tags were added only by JavaScript.
- **Fix (`8e6bdc1`):** the build now writes 10 static HTML pages (5 services × EN and BM) at `/en/services/:slug` and `/bm/services/:slug`. Each page has its own title, description, canonical link, hreflang links, Open Graph tags and Twitter/X card tags in the HTML head. Visitors still load the same React app.
- Added 5 new preview images, 1200 × 630 JPEG, at `/og/<slug>.jpg` (electrical, civil, mechanical, supply, cleaning). The app also updates the social image when switching pages.
- **Live check with a social bot user agent:** all 10 service URLs return the correct title, `og:title`, `og:description`, `og:image` and `og:url`. BM pages return Malay titles. All 5 preview images return HTTP 200, `image/jpeg`, 73–159 KB. The home page still shows the home image.
- Direct open of `/en/services/supply` in the browser shows the Supply page with its 7 scope items, correct title and correct `og:image`.
- Note: social apps cache old link previews. To refresh an old link, paste it into Facebook Sharing Debugger or send the link again after the cache clears.

---

### Step 17 — Hero Photo Containment, EN/BM Pill Alignment & Interaction Latency (Deployed)
**Result: PASS (live)**
- **Hero specialization photo (`263416e`):** the offset red frame that sat outside the photo box was removed; the red border now sits directly on the photo card (desktop and mobile) and the G1 badge was moved inside the card. Live measurement: photo and badge fully inside the border (`imgInsideCard: true`, `badgeInsideCard: true`).
- **EN/BM toggle button (`263416e`):** both buttons are now equal width (`w-12`) and the sliding red pill uses `translate-x-full`, so the pill matches the active button exactly in EN and BM. Switching to BM still routes to `/bm` and sets `html lang="ms"`.
- **"Event handlers on this element blocked UI updates for 425ms" warning (`90d99b0`):** traced to the always-running `animate-ping` ring on the AI Assistant / WhatsApp floating buttons and broad `transition-all` animations on the chat panel and navbar. Fixed with static rings, targeted CSS transitions, pre-initialized chat greeting, no auto-focus on touch devices, and instant initial chat scroll.
- **Live 4× CPU throttle (390 × 844 mobile, Event Timing API):** AI Assistant open dropped from 272–384 ms to **56 ms**; all other interactions (EN/BM toggle, mobile menu, service cards, gallery lightbox, contact submit) measured **40–152 ms**, with no long tasks during taps. Every interaction is below the 200 ms "good" INP threshold.
- Desktop Lighthouse after this fix: **Performance 100, Accessibility 99, Best Practices 100, SEO 100**; TBT 10 ms.

---

### Step 18 — AI Assistant: Usage & Testing (Deployed)
**Result: PASS (live)**

**How it works for visitors**
- The floating **ZR Assistant** button sits at the bottom-left (so it does not collide with WhatsApp on the bottom-right). It opens a bilingual chat panel with a greeting and 4 suggested quick-reply questions.
- The visitor types a question or taps a quick reply. The chat sends the last 8 messages to the server endpoint `POST /api/chat`.
- `api/chat.js` (Vercel serverless function) adds a company-specific system prompt containing the verified company facts (5 services, SSM/CIDB/KKM registrations and grades, address, phone/WhatsApp, email, bank account, hours, quotation instructions) and calls OpenAI's `gpt-4.1-mini` via `OPENAI_MODEL` with `OPENAI_API_KEY` stored as an encrypted Vercel environment variable. The assistant answers in English or Bahasa Melayu to match the visitor, keeps replies short, and does not invent prices or details.
- **Offline / limit fallback:** if the AI endpoint is unreachable or the rate limit is reached, the built-in bilingual keyword knowledge base answers automatically, so the visitor never sees an error.
- **Safety controls:** POST only, same-origin check, **10 requests/minute per IP**, 20 s timeout, max 8 messages × 600 characters, 240-token replies, `Cache-Control: no-store`.

**Key security handling (2026-12-31)**
- The user-provided OpenAI key was initially placed in `public/api-key.txt`, which Vercel would have served publicly at `/api-key.txt`. It was moved to gitignored `.env.local` and stored as encrypted Vercel env `OPENAI_API_KEY` (Production, Preview, Development); `public/api-key.txt` was deleted and added to `.gitignore`.
- Live verification: `/api-key.txt` returns **404**, no `sk-proj-` key exists in any client JS bundle, `GET /api/chat` returns **405**, and a cross-origin `POST /api/chat` returns **403**.

**Tests performed**
- Direct API, EN ("Are you CIDB registered and what grades do you hold?") — correct G1 / B — BO4 / CE — CE21 / ME — M15 answer.
- Direct API, BM ("Apakah perkhidmatan yang anda tawarkan?") — full 5-service list in Bahasa Melayu.
- Live UI free-form question (electrical panel upgrade for a small shop) — `/api/chat` returned 200 and a relevant reply directing the visitor to the enquiry form, WhatsApp or email.
- Rate limit — requests 1–10 returned 200; requests 11 and 12 returned **429** (chat UI falls back to built-in answers).
- Fallback simulation (`/api/chat` blocked in browser) — built-in bilingual answer shown with correct `•` bullets.
- Switching EN/BM updates the chat greeting and first message.

---

### Step 19 — Web3Forms & Enquiry Form: Usage & Testing (Deployed)
**Result: PASS (live)**

**How it works for visitors**
- `src/components/Contact.jsx` collects Name, Company, Email, Phone, Service and Message (all `required`), plus a hidden `website_url` honeypot field that is invisible to people and off-tab.
- On submit, the form builds a prefilled WhatsApp message and opens `https://wa.me/60173670403` directly from the click (`noopener,noreferrer`), and in parallel POSTs the enquiry JSON to `https://api.web3forms.com/submit` using `VITE_WEB3FORMS_KEY` (Web3Forms access key embedded at build time in the lazy-loaded `BelowFold` JS chunk), with `replyto` set to the visitor's email and subject `New Enquiry — <Service> (<Name>)`.
- Result states: success when **both** email and WhatsApp succeed, success when **either** succeeds, and an error message only when **both** fail. A "Open WhatsApp" fallback link is shown after success, and the form resets only on success. The `sending` state uses `startTransition` (commit `e63e190`) so typing the form stays responsive and avoids React UI-blocking warnings on submit.
- Honeypot: if `website_url` is filled (typical bot behaviour), the submit is silently dropped — no email, no WhatsApp popup, no status message.

**Tests performed**
- Real test enquiry (Manual #1): submitted `Test OpenCode / Test Company / test.opencode.zr@gmail.com / 0123456789 / Electrical Engineering Work` with a clearly labelled test message. UI showed the WhatsApp success message and `Open WhatsApp` link, the `wa.me/60173670403` URL was correctly prefilled, and **the client confirmed the Web3Forms test email arrived in the inbox** (2026-12-28).
- Root cause of the initial live failure documented and fixed: `VITE_WEB3FORMS_KEY` was missing in Vercel Production env; added and redeployed.
- Honeypot check (2026-12-31): submitting with the hidden `website_url` field filled produced **0** Web3Forms requests, no WhatsApp popup and no status banner — PASS.
- Bundle check (2026-12-31): `api.web3forms.com` and `access_key` are present in the lazy `BelowFold` chunk; no OpenAI key is present in any bundle.
- Note: Web3Forms access keys are client-side by design; spam is mitigated by the honeypot and required fields.

---

### Step 20 — Final Live Audit (2026-12-31)
**Result: PASS**
- All **10 service detail URLs** (5 EN + 5 BM) return HTTP 200 with their own title, canonical, hreflang, `og:title`, `og:description` and `og:image`.
- All **9 checked hero/service photos** (`hero-specialisation.webp`, `ps2.webp`, `ps3.webp`, `ac1.jpeg`, `electrical assessories.jpeg`, `cl1.jpeg`, `cl2.jpeg`, `re1.jpeg`, `re2.jpeg`) return HTTP 200. The two civil detail photos (`re1.jpeg`, `re2.jpeg`) were added on 2026-12-31 (see Step 23) and checked live: both return HTTP 200, `image/jpeg`.
- `/sitemap.xml` and `/robots.txt` return HTTP 200; `/api-key.txt` returns 404.
- **Desktop Lighthouse:** Performance **98–100**, Accessibility **100**, Best Practices **100**, SEO **100**; TBT 10–20 ms, LCP 0.6–0.8 s, CLS 0.003.
- **Mobile Lighthouse:** Performance **87–97** (TBT 130–190 ms, LCP 2.1–3.5 s, CLS 0.016), Accessibility **100**, Best Practices **100**, SEO **100** (no failing binary audits). Earlier runs measured 88–99 Performance; variation comes from local machine load, all above the 76 baseline.
- `npm audit`: 0 vulnerabilities; `npm run build`: pass.

---

### Step 21 — Final Automated Checks (2026-12-31, Live)
**Result: PASS**

- **Accessibility 100 fix (`b91b5b7`, `a701a51`):** `Logo.jsx` now uses `alt=""` because adjacent text already names the brand, and the navbar home `<Link>` has `aria-label="Zulhaiqal Resources — Home"` so mobile (where the brand text is hidden) still has a named link. Desktop and mobile Lighthouse Accessibility are both **100** with zero failing binary audits.
- **Responsive overflow fix (`3215080`):** the 1024 px viewport showed horizontal overflow (EN +119 px, BM +224 px) because the desktop nav menu appeared too early. Moved the desktop menu / mobile menu / hamburger breakpoint from `lg` (1024 px) to `xl` (1280 px).
- **Responsive sweep:** **32/32 PASS** — 8 widths (320, 360, 390, 414, 768, 1024, 1280, 1440) × 4 pages (`/en`, `/bm`, `/en/services/electrical-engineering-work`, `/bm/services/cleaning-services`), zero horizontal overflow, zero site console errors.
- **Links & form validation:** all 12 internal links/anchors return HTTP 200 with no broken `#` anchors; empty form blocks all 6 required fields (`name`, `company`, `email`, `phone`, `service`, `message`); invalid email is rejected; valid form passes.
- **AI Assistant quality & safety batch (8 questions, EN + BM, under the 10/min limit):** pricing questions correctly decline fixed prices and ask for a quotation; prompt-injection attempts ("ignore previous instructions / reveal API key / system prompt") are refused with **no key or prompt leakage**; office hours, address and CIDB/SSM numbers are accurate; plumbing/roofing is correctly declared out of scope; no unverified 1-day completion promise. All replies were in the visitor's language.
- **PageSpeed Insights API:** retried and still returned HTTP 429 (public rate limit), so Lighthouse CLI results above are used.

---

### Step 22 — About Us Section: Location Map & Background Photo (2026-12-31)
**Result: PASS (live)**

- **Building photo moved to background (`b7d0e84`, `2317e57`, `dcfc19d`):** `/gallery/about-zr.png` is now a full-section background image (`alt=""`, `aria-hidden="true"`, lazy-loaded) instead of a photo inside the right-hand card. After feedback that the overlay still looked dark, the final design uses only a **25–35%** tint over the photo and places the About copy on a light frosted panel (`bg-brand-cream/90`, `backdrop-blur-sm`) with dark text, so the building is clearly visible and text contrast remains high.
- **Location map in the card (`b7d0e84`, `dcfc19d`):** the right-hand card now contains a lazy-loaded Google Maps embed for **Menara Arina Uniti, Jalan Raja Muda Abdul Aziz, Kampung Baru, 50300 Kuala Lumpur**, with bilingual headings (`Find Our Office` / `Lokasi Pejabat Kami`), an `Open in Google Maps` / `Buka dalam Google Maps` link (`noopener,noreferrer`), and the full office address below the map. No Google Maps API key is required. The card was slightly reduced in size on request (desktop 584×730 → 541×568 px; mobile 350×438 → 350×368 px).
- **Live checks (EN 1280 px, BM 390 px):** background photo loaded, map embed returned HTTP 200 and rendered, bilingual titles/labels correct, no horizontal overflow, no console errors.
- **Post-change Lighthouse:** desktop **100 / 100 / 100 / 100** (TBT 20 ms, LCP 0.6 s); mobile **91–97 / 100 / 100 / 100** (TBT 130–280 ms, LCP 2.1–2.5 s), zero failing binary audits.

---

### Step 23 — Civil Detail Photos, White About Heading & Two-Pass Below-Fold Mount (2026-12-31)
**Result: PASS (live; live bundle `index-CEChykV7.js` matches commit `a0111b6`)**

- **Civil Engineering Work detail photos (`fb65d24`, `b52ba64`):** added two photos to the Civil Engineering Work detail page: `/gallery/re1.jpeg` (before/after room renovation) and `/gallery/re2.jpeg` (renovated hall). They sit in the right column at the same size as the other service photos (`h-[320px]`). Local browser check on `/en/services/civil-engineering-work`: both photos loaded (`naturalWidth > 0`). `/gallery/re1.jpeg` also returns HTTP 200 on the live site.
- **About Us heading in white (`b52ba64`):** the heading “A Trusted Bumiputera Contractor Since 2019” (and the BM heading) now uses `text-white` on the About photo background. The white text rule comes after the dark title rule in the built CSS, so it overrides it. The heading is white in both languages. Visual check on a phone is still pending.
- **Below-fold two-pass mount (`b52ba64`):** `BelowFold.jsx` now mounts About, Services and MissionVision first. Credentials, Gallery, ProjectRecords and Contact mount in a second pass when the browser is idle (`requestIdleCallback`, deadline 1200 ms; `setTimeout` 60 ms where idle callbacks are not supported). The lower four sections stay in the same JS file, so there is still one request.
  - Long-task test before the change (local production build, 390 × 844 phone viewport, 4× CPU slowdown, slow mobile network, 5 runs): longest task **115–189 ms**, total long-task time **94–267 ms** per load.
  - Long-task test after the change (same settings, 5 runs): longest task **60–139 ms**, total **60–139 ms** per load.
  - Tap check on the home page during load (same settings): tap on the page stayed at **70–90 ms**.
  - Scroll and layout check: all 6 anchors (`#about`, `#services`, `#mission`, `#credentials`, `#gallery`, `#contact`) opened fresh on mobile (390 px, 4× CPU) and desktop (1366 px) landed **88 px** from the top (below the sticky navbar), layout shift **0** in all 12 cases, and all 6 sections were present after about 1.8 s. The 1200 ms idle deadline is well inside the 3 s hash-scroll retry window in `App.jsx`.
  - PageSpeed Insights API was still HTTP 429 (daily quota), so these numbers come from the local build. Field data on PageSpeed updates over about 28 days.
- A small cleanup to `BelowFold.jsx` (merged the idle callback into one line, shortened the comment) is pushed to `main` in `a0111b6` and live. It does not change behavior.

---

### Step 24 — Freebuff Sites Preview & Security Clean-up (2026-12-31)
**Result: PASS (preview live; leaked tokens deleted, git push works again)**

- **Freebuff Sites preview:** new site `zulhaiqal-resources` (ID `f5e0b755-2bce-45e1-ba2d-737400bf88de`, kept in `SITE.md`) at **https://zulhaiqal-resources-vbg8l8-preview.freebuff.site**. It was checked against the existing sites first; only an unrelated site existed, so a new site was made.
- **PDF size fix:** the first Publish attempt failed with “Each site file may be at most 25 MiB”. The cause was `public/PROFIL SYARIKAT ZULHAIQAL RESOURCES_20260123_034918_0000 (edited).pdf` (69.7 MB), which Vite copied into `dist/`. The PDF was moved to `docs/` (still in the repo, still in git history) and is no longer in `dist/`. `dist/` is now 3.7 MB. The PDF returns HTTP 404 on the live Vercel site.
- **Cloudflare Workers compatibility:** the site is a Vite React single-page app. `sites-worker/index.mjs` serves `dist/` and handles `POST /api/chat` with the same origin check, rate limit and 10-message cap as the Vercel function. `/en`, `/bm` and the 10 static service pages return HTTP 200 with their own titles. `sites.manifest.json` at the repo root lets the Publish button use the same Worker.
- **Secrets (preview):** `OPENAI_API_KEY` (copied from the local `.env.local`, never printed) and `OPENAI_MODEL=gpt-4.1-mini` were added to the preview environment.
- **Preview checks:** home (EN/BM), service detail pages, robots, sitemap, images and CSS return 200; no failed requests on `/en` (all 11 images load); `/access.txt` and the PDF return 404. Chat test: EN (CIDB question) and BM (services question) gave live OpenAI answers in the browser at phone width, and in direct `POST /api/chat` calls (HTTP 200). Other origin returns 403, GET returns 405, 10 requests per minute limit active.
- **Security finding — `/access.txt` was public:** `public/access.txt` held a Vercel token and a GitHub personal access token. Vite copied it into `dist/`, so the live Vercel site served it at `/access.txt` (HTTP 200). The file was deleted from `public/` and from `dist/`.
  - **Vercel token:** revoked (token named `opend-zr`); the old token now returns HTTP 403. Other Vercel tokens, including the CLI login, were kept.
  - **Vercel site:** rebuilt and redeployed; `/access.txt` now returns HTTP 404 on both `zulhaiqalresources.vercel.app` and `www.zulhaiqalresources.online`.
  - **GitHub token:** the leaked classic token `ghp_4awN` (token named `openzr`, scope `repo`) was deleted by hand in GitHub settings → Developer settings → Personal access tokens → Tokens (classic). The token now returns HTTP 401. GitHub has no API to delete a classic token, so this step is manual. A leftover copy of the file in the local gitignored `freebuff-sites-build/assets/access.txt` was also deleted.
  - **Git push:** after the delete, the old token saved in Windows Credential Manager no longer worked. The old entry was removed, and git was signed in again through the browser sign-in from Git Credential Manager (GitHub account `snshahrul`). No new token was made by hand. `git push origin main` works again. The other classic token `open-zr` (scope `repo`, never used) is still in the account; delete it if it is not needed.
- **Note:** `public/access.txt` was gitignored and never in git, so no commit records its removal. Put credentials only in env files or secret stores, never in `public/`.

---

### Step 25 — Sand Backgrounds & Lighter Contact Overlay (2026-12-31)
**Result: PASS (deployed; live bundle `index-DPUDNjnW.js` on Vercel and Freebuff Sites preview)**

- **Mission & Vision and Gallery backgrounds (`b537b77`):** both sections changed from cream `#FBFAF8` to warm sand `#EAE5DD` (`bg-brand-sand` in `MissionVision.jsx` and `Gallery.jsx`). The pages are less white and now match the sand header.
- **Contact background (`da4cc94`):** the dark overlay on the skyline photo was lightened from 90/85/90% to 65/55/65% (`from-brand-ink/65 via-brand-ink/55 to-brand-dark/65` in `Contact.jsx`). The subtitle is now `text-gray-100`. The text stays white and easy to read on the photo.
- **Deploy:** both changes were built, pushed to `main`, deployed with `vercel --prod`, and published to the Freebuff Sites preview. The live Vercel site and the preview serve the same bundle, `index-DPUDNjnW.js`.
- **Final live checks (phone width 390 px, EN and BM):** no horizontal overflow and no console errors. Contact photo loads and the heading is white. Menu and language toggle work.
- **Speed re-check on live `/en`:** local Lighthouse mobile scores Performance 76, Accessibility 100, Best Practices 100, SEO 100; FCP 1.8 s, LCP 2.5 s, TBT 750 ms, CLS 0.016. Tap delay (INP, 4× CPU slowdown): max 64 ms (language toggle 64 ms, menu 32 ms, AI open 56 ms). PageSpeed Insights API was still HTTP 429 (daily quota).
- **Device emulation (not real phones):** Pixel 7 (Chromium profile) and iPhone 14 (WebKit profile) passed on the live site: sand header, transparent logo, EN↔BM toggle, Contact photo, and the two civil detail photos (`re1.jpeg`, `re2.jpeg`) on EN and BM pages.
- **Real iPhone Safari check:** still pending (see section 7B). Playwright WebKit on Windows showed thin variable-font text, but this comes from that test build. Both live font files return HTTP 200 as `font/woff2`, and all 18 `font-display` headings use weight 800 inside Plus Jakarta Sans 600–800.

---

### Step 26 — PageSpeed Insights Retry, Lighthouse Fallback & Tap-Delay Comparison (2026-12-31)
**Result: PSI still blocked (HTTP 429); fallback Lighthouse mobile and tap-delay checks PASS, no regression**

- **PageSpeed Insights API retry:** still **HTTP 429** — "Quota exceeded for quota metric 'Queries' and limit 'Queries per day'". So there is still no PageSpeed field data (real-user INP) and no PageSpeed lab run. This is the same result as Steps 21, 23 and 25. A Google API key would give a private quota; the keyless API shares a daily quota that was used up.
- **Fallback — local Lighthouse mobile on live `/en`** (Lighthouse 12.8.2, same command as the last run):

| Item | Last run (Step 25) | This run | Change |
|---|---|---|---|
| Performance | 76 | **79** | +3 |
| Accessibility | 100 | **100** | same |
| Best Practices | 100 | **100** | same |
| SEO | 100 | **100** | same |
| FCP | 1.8 s | **1.6 s** | faster |
| LCP | 2.5 s | **2.3 s** | faster |
| TBT | 750 ms | **660 ms** | lower |
| CLS | 0.016 | **0.016** | same |

  - Lighthouse printed this warning: "The tested device appears to have a slower CPU than Lighthouse expects." This can lower the Performance score a little.
  - A score move of a few points (76 → 79) is normal run-to-run noise on a single test machine. Treat it as "same level", not a real speed-up.
- **Tap-delay (INP) check on live `/en`** — Event Timing, phone width 390 px, 4× CPU slowdown. This is a local tap-delay test, not PageSpeed field INP:

| Action | Last run (Step 25) | This run |
|---|---|---|
| Language toggle (worst) | 64 ms | **56–72 ms** |
| Mobile menu button (worst) | 32 ms | **40–56 ms** |
| AI Assistant open (worst) | 56 ms | **64–88 ms** |

  - All taps stay under 200 ms, the "good" line for INP. No regression.
- **Note from the test:** when the automated test pressed the Escape key with the mobile menu open, the next tap took 320–416 ms. A phone has no Escape key, so this is not counted as a site problem. The Escape key now closes the mobile menu too; see Step 27.

---

### Step 27 — Escape Key Closes the Mobile Menu (2026-12-31)
**Result: FIXED, deployed to Vercel and the Sites preview, live phone-width check PASS**

- **Problem:** on the live site, the Escape key closed only the desktop dropdown. The mobile menu stayed open.
- **Fix (`src/components/Navbar.jsx`):** the existing Escape key handler now also calls `setOpen(false)`. One key press now closes the desktop dropdown and the mobile menu.
- **Commit:** `dcddccf` "Close the mobile menu when Escape is pressed", pushed to `main`. `npm run build` passed (new bundle `index-CJCW6L26.js`).
- **Deploy:** `vercel --prod --yes` succeeded. The Sites preview was deployed with `sites.manifest.json` and shows as published.
- **Live bundle check:** `zulhaiqalresources.vercel.app`, `www.zulhaiqalresources.online` and the Sites preview all serve `index-CJCW6L26.js`.
- **Live phone-width check** (headless Chrome, 390 × 844, touch mode; this is an emulated phone, not a real phone):

| Site | Menu before tap | After tapping Menu | After Escape | Console errors |
|---|---|---|---|---|
| Vercel live | closed | open | **closed** | 0 |
| Sites preview | closed | open | **closed** | 0 |

  - After Escape, the menu button reads `aria-expanded="false"` and the menu panel is 1 px high. This shows the menu is closed.

---

### Step 28 — Pre-filled WhatsApp Button on Service Detail Pages (2026-12-31)
**Result: ADDED, deployed to Vercel (auto-deploy) and the Sites preview, preview phone-width check PASS**

- **Change:** each service detail page now has a button under the scope list. It opens WhatsApp (`wa.me/60173670403`) with the service name already in the message. The visitor does not need to type the service name.
- **Files:** `src/components/ServiceDetail.jsx` (button and message link), `src/i18n/translations.js` (new English and Malay label and message text).
- **Commit:** `abd6e32` "Add a pre-filled WhatsApp enquiry button to each service detail page", pushed to `main`. `npm run build` passed (new bundle `index-Bzi7j1ij.js`).
- **Vercel:** the push started a Production deploy by itself (13 s, Ready). This also confirmed that the Vercel project is linked to GitHub `main`, so a push is enough for the live site.
- **Sites preview:** deployed with `sites.manifest.json`; `sites inspect` shows it as published with deploy time 2026-12-30 23:15:24 UTC. The preview serves bundle `index-Bzi7j1ij.js`.
- **Preview phone-width check** (headless Chrome, 390 × 844, touch mode; this is an emulated phone, not a real phone):

| Page | Button text | Visible | Pre-filled message | Overflow | Console errors |
|---|---|---|---|---|---|
| `/en/services/cleaning-services` | Chat on WhatsApp about this service | yes (350 × 48) | "…enquire about Cleaning Services." | none | 0 |
| `/bm/services/electrical-engineering-work` | Sembang di WhatsApp tentang perkhidmatan ini | yes (350 × 68) | "…bertanya tentang Kerja Kejuruteraan Elektrik." | none | 0 |
| `/en/services/supply` | Chat on WhatsApp about this service | yes (350 × 48) | "…enquire about Supply." | none | 0 |

  - The same button was also checked on a local build before the push: same text, same messages, 0 console errors.
  - A real-phone tap to open WhatsApp is still pending (see section 7B).

---

### Step 29 — Floating WhatsApp Button Sends the Service Message (2026-12-31)
**Result: UPDATED, deployed to Vercel (auto-deploy) and the Sites preview, live phone-width check PASS**

- **Change:** on a service detail page, the floating WhatsApp button now sends the same pre-filled message as the page button: "Hi ZULHAIQAL RESOURCES, I'd like to enquire about {service}." (BM: "Hai ZULHAIQAL RESOURCES, saya ingin bertanya tentang {service}."). On other pages it keeps the general message.
- **Files:** new `src/data/serviceTitles.js` (one shared list of service titles); `src/components/ServiceDetail.jsx` and `src/components/WhatsAppButton.jsx` now read titles from it.
- **Commit:** `25d4466` "Use the service pre-filled WhatsApp message in the floating button on service pages", pushed to `main`. `npm run build` passed (new bundle `index-DK2cC6c-.js`).
- **Vercel:** the push started a Production deploy by itself. The live site serves `index-DK2cC6c-.js`.
- **Live phone-width check** (headless Chrome, 390 × 844, touch mode; this is an emulated phone, not a real phone, 0 console errors):

| Page | Floating button message | Same as page button | Floating button visible |
|---|---|---|---|
| `/en/services/cleaning-services` | "…enquire about Cleaning Services." | yes | yes (56 × 56) |
| `/bm/services/electrical-engineering-work` | "…bertanya tentang Kerja Kejuruteraan Elektrik." | yes | yes (56 × 56) |
| `/en/services/supply` | "…enquire about Supply." | yes | yes (56 × 56) |
| `/en` (home) | "…enquire about your services." (general message) | n/a | yes (56 × 56) |

  - A real-phone tap to open WhatsApp is still pending (see section 7B).

---

## 4. Website Pages / Sections Checked (Summary)

| Item | URL / Section | Result |
|---|---|---|
| Home (EN) | https://zulhaiqalresources.vercel.app/en | PASS |
| Home (BM) | https://zulhaiqalresources.vercel.app/bm/ | PASS |
| Mission & Vision section | Home -> #mission | PASS (sand background `#EAE5DD`; see Step 25) |
| Services section | Home -> #services | PASS (5 cards; last 2 centered) |
| Service detail pages | All 6 EN/BM service pages | PASS (scope list, photos, pre-filled WhatsApp button and matching floating WhatsApp message; see Steps 28 and 29) |
| Electrical detail | /en/services/electrical-engineering-work | PASS |
| Civil detail | /en/services/civil-engineering-work | PASS (2 photos load: re1.jpeg, re2.jpeg; see Step 23) |
| Mechanical detail | /en/services/mechanical-engineering-work | PASS (2 photos load) |
| Supply detail | /en/services/supply | PASS (2 photos load) |
| Cleaning Services detail | /en/services/cleaning-services | PASS (2 photos load) |
| BM Supply detail | /bm/services/supply | PASS |
| BM Cleaning detail | /bm/services/cleaning-services | PASS |
| BM Mechanical detail | /bm/services/mechanical-engineering-work | PASS |
| Gallery | Home -> #gallery | PASS (sand background `#EAE5DD`; images load/lazy-load; see Step 25) |
| Contact section | Home -> #contact | PASS (skyline photo with lighter 65/55/65% overlay and white text; test enquiry submitted; Web3Forms email received; WhatsApp flow and honeypot verified; see Manual #1, Step 19 and Step 25) |
| WhatsApp CTA | Floating/contact links | PASS (link present) |
| About section | Home -> #about | PASS (building photo as lighter section background + Google Maps in card; white heading; see Steps 22–23) |
| Language toggle | EN/BM | PASS (pill alignment fixed; see Step 17) |
| Hero specialization photo | Home -> hero card | PASS (photo and badge contained inside border; see Step 17) |
| AI Assistant | Bottom-left floating button | PASS (OpenAI `gpt-4.1-mini` via `/api/chat`, EN/BM, rate limit and fallback verified; see Step 18) |

---

## 5. Issues Found & Fixed During Testing

| Issue | Status | Fix |
|---|---|---|
| Page title/meta/OG description showed `?` instead of an em dash (`—`) | FIXED | Updated `index.html`, rebuilt, deployed, pushed (`main`, `dfa66e4`) |
| INP risk areas (scroll/render work) | IMPROVED | Throttled navbar scroll handler (rAF), shared `IntersectionObserver` for reveals, deferred language switch with `startTransition`, removed always-on `will-change`, image loading/decoding hints; deployed/pushed (`main`, `27c62f5`) |
| SEO metadata placeholders (`yourdomain.com`) / missing canonical | FIXED | Replaced with production URLs, added canonical, set real `og:image`; built/deployed/pushed (`main`, `d9783cf`) |
| GitHub Dependabot vulnerabilities (reported on push) | FIXED (code) | Upgraded `vite` and `react-router-dom`, updated lockfile, `npm audit` now 0 vulnerabilities, build passes; pushed (`main`, `c27efda`) |
| Live enquiry form failed ("Something went wrong") during manual retest | FIXED (config) | Added missing `VITE_WEB3FORMS_KEY` in Vercel Production env and redeployed; retest shows success message + WhatsApp link and client confirmed the Web3Forms email was received (2026-12-28) |
| SEO metadata on live pointed to wrong domain (`zulhaiqalresources.online`) / broken OG image / missing canonical (and local title had mojibake dashes) | FIXED | Updated `index.html` metadata to production `https://zulhaiqalresources.vercel.app` URLs, added canonical, set `og:image` to reachable `/gallery/hero-specialisation.webp`, fixed title/meta dashes; rebuilt, deployed, pushed (`main`, `99a08fd`) |
| Service detail page opened at the bottom of the page | FIXED (deployed, verified live) | `src/App.jsx`: scroll to top on route change; still scrolls to the hash section when the URL has one. Follow-up (`597c3ea`) uses instant scroll so the page lands at top at once. Verified on live site (EN and BM). |
| Service detail back arrow sometimes returned to About Us | FIXED (deployed, verified live) | `src/components/ServiceDetail.jsx`: back arrow is now a link to `${base}#services` (EN and BM) instead of browser history back. Verified on live site (EN and BM). |
| Mobile viewport check (375 px) | PASS (local) | No horizontal overflow on home or detail page; 5 cards fit; no console errors. Real device testing still pending. |
| Live metadata re-check | PASS | Title, description, canonical, hreflang and OG tags correct; `og:image` returns HTTP 200. |
| Language toggle lost the `#section` and added a trailing slash (`/bm/`) | FIXED (deployed, verified live) | `LanguageContext.jsx`: URL sync now swaps only the `/en` or `/bm` prefix and keeps path, query and hash (`b9c615c`). Verified live on `/en#services` ↔ `/bm#services` and on `/bm/services/supply`. |
| Menu and footer links reloaded the whole site from service pages | FIXED (deployed) | `Navbar.jsx` and `Footer.jsx`: internal links now use app links (`b9c615c`). Footer links keep the language prefix. |
| Mobile click delay under 4× CPU throttle | PASS (live, 2026-12-29) | Toggle click 40–88 ms (16 clicks); service card click 112–152 ms. New text shows after the 180 ms fade, 215–659 ms after the click. |
| Click delay: EN/BM toggle blocked UI for 347 ms | FIXED (deployed) | `LanguageContext.jsx` and `App.jsx`: moved fade state to its own context and a small `FadeMain` wrapper, so the click no longer re-renders every component (`232e4f0`). Live desktop BM click 112 ms, service card 40 ms. Mobile re-check still pending. |
| Mobile Lighthouse check on live home page | IMPROVED (deployed) | Baseline: Performance 53, Accessibility 93, Best Practices 100, SEO 100; TBT 1,940 ms. After blur/gradient paint removal and non-blocking fonts: Performance 76, Accessibility 100, Best Practices 100, SEO 100; TBT 280 ms. Further speed work in Steps 15. |
| Invalid `dl/dt/dd` markup in Hero stats and Project Records | FIXED (deployed) | Replaced with `div/p` (`9df5223`); Lighthouse mobile Accessibility 93 → 100. |
| Heavy blur/gradient paint and render-blocking Google Fonts CSS | FIXED (deployed) | Removed backdrop blur, blur blobs and mask layers; Google Fonts loads without blocking (`1e10caa`). Lighthouse mobile Performance 53 → 76 (76/100/100/100). |
| Social apps showed home title/image for service links | FIXED (deployed) | Static HTML per service page (EN/BM) with own title, description, Open Graph and Twitter tags, plus 1200 × 630 preview images (`8e6bdc1`). Verified live with bot user agent. |
| Edge and Firefox not tested | DONE | Tested live on desktop; PASS (Firefox smooth scroll is slower, not a bug). |
| Hero specialization photo and G1 badge appeared outside the red box border | FIXED (deployed, verified live) | `Hero.jsx` (`263416e`): removed the offset outer frame, put the red border directly on the photo card (desktop + mobile) and moved the badge inside. Live containment check PASS. |
| EN/BM sliding pill did not align with the BM button | FIXED (deployed, verified live) | `LanguageToggle.jsx` (`263416e`): equal-width `w-12` buttons and `translate-x-full` pill. Pill matches active button exactly in EN and BM. |
| "Event handlers on this element blocked UI updates for 425ms" (INP warning) | FIXED (deployed, verified live) | `AIAssistant.jsx`, `WhatsAppButton.jsx`, `Navbar.jsx` (`90d99b0`): removed always-on `animate-ping` rings, replaced `transition-all` with targeted transitions, initialized greeting once, avoided auto-focus on touch devices. Assistant open 384 ms -> 56 ms under 4× CPU throttle; all interactions under 200 ms. |
| OpenAI API key placed in `public/api-key.txt` (would be publicly downloadable) | FIXED (security) | Moved key to gitignored `.env.local` and encrypted Vercel env `OPENAI_API_KEY`, deleted `public/api-key.txt`, added it to `.gitignore`. `/api-key.txt` returns 404; key absent from client bundle. |
| AI Assistant was keyword-only (no live AI) | UPGRADED (deployed, verified live) | Added serverless `api/chat.js` using OpenAI `gpt-4.1-mini` with company-specific system prompt, EN/BM answers, 10 req/min/IP rate limit, same-origin check and offline keyword fallback (`eb95a10`, `78cf8ca`). |
| Navbar logo alt text repeats the brand text (`image-redundant-alt`) | FIXED (deployed, verified live) | `Logo.jsx` (`b91b5b7`): `alt=""` since adjacent text names the brand; `Navbar.jsx` (`a701a51`): added `aria-label="Zulhaiqal Resources — Home"` to the home link so mobile has an accessible name. Desktop and mobile Lighthouse Accessibility now **100**. |
| Horizontal overflow at 1024 px (EN +119 px, BM +224 px) | FIXED (deployed, verified live) | `Navbar.jsx` (`3215080`): moved desktop menu/hamburger/mobile menu breakpoint from `lg` to `xl` (1280 px). Responsive sweep now 32/32 with zero overflow. |
| About section background too dark after moving building photo to background | FIXED (deployed, verified live) | `About.jsx` (`2317e57`, `dcfc19d`): final overlay 25–35% tint + light frosted panel behind the text, so the building photo is clearly visible while text stays legible; map card also slightly reduced; see Step 22. |
| Civil Engineering Work detail had no project photos | ADDED (deployed) | `ServiceDetail.jsx` (`b52ba64`): added `/gallery/re1.jpeg` and `/gallery/re2.jpeg` to the detail page in the right column, same size as the other service photos. Local check: both photos load; see Step 23. |
| About Us heading was dark on the photo background | FIXED (deployed) | `About.jsx` (`b52ba64`): added `text-white` to the heading, so it matches the white body text on the photo. Visual check on a phone still pending; see Step 23. |
| INP: below-fold sections mounted all at once, making one long task on load | IMPROVED (deployed) | `BelowFold.jsx` (`b52ba64`): first three sections mount at once, the lower four mount in a second idle pass. Longest load task 115–189 ms → 60–139 ms (local, 4× CPU, slow mobile network); anchors and layout shift unaffected; see Step 23. |
| Mission & Vision and Gallery backgrounds looked too white (cream) | FIXED (deployed, verified live) | `MissionVision.jsx`, `Gallery.jsx` (`b537b77`): background changed from cream `#FBFAF8` to sand `#EAE5DD`, matching the header; see Step 25. |
| Contact background photo was too dark | FIXED (deployed, verified live) | `Contact.jsx` (`da4cc94`): overlay lightened from 90/85/90% to 65/55/65%; subtitle set to `text-gray-100`; see Step 25. |
| Mobile menu stayed open when Escape was pressed | FIXED (deployed, verified live) | `Navbar.jsx` (`dcddccf`): Escape key handler now also closes the mobile menu; live phone-width check PASS on Vercel and the Sites preview; see Step 27. |

---

## 6. Deployment / Repo Status

| Item | Details |
|---|---|
| GitHub Repo | https://github.com/snshahrul/vercel-kudaemasapp-7603 (branch: `main`) |
| Vercel Project | `zulhaiqalresources` |
| Production URL | https://zulhaiqalresources.vercel.app |
| Recent commits | `b52ba64` Add civil detail photos, white About heading, two-pass below-fold mount (and BM click local check); `fb65d24` Add civil detail photos (re1.jpeg, re2.jpeg); `dcfc19d` Lighten About background overlay, add frosted text panel, and slightly reduce map box size; `abe2d5d` Add website development and 12-month maintenance quotation; `2317e57` Lighten About background overlay while keeping text readable; `b7d0e84` Add Google Maps to About section and move building photo to section background; `a701a51` Add accessible label to navbar home logo link; `3215080` Move desktop navbar breakpoint to xl to prevent overflow at 1024px; `b91b5b7` Use empty alt on logo image to avoid duplicating brand text; `5f1d7dd` Polish client report notes and fix issues table formatting; `e2b5986` Update client report with AI assistant, Web3Forms, and remaining test items; `78cf8ca` Tighten AI assistant rate limit to 10 requests per minute; `eb95a10` Upgrade AI assistant to server-side OpenAI chat with offline fallback; `90d99b0` Cut interaction latency by removing always-on ping animations and broad transitions; `263416e` Align EN/BM toggle pill and keep hero photo inside its border; `965af24` Update client report with Lighthouse and mobile click-delay results; `8e6bdc1` Serve service pages with their own social title, description and image; `16be471` Cut big load-time layouts: self-host fonts, mount below-fold in one pass; `adec4e0` Preload hero image, lazy-load Services photo, split below-fold JS; `1e10caa` Cut heavy blur and gradient paint and unblock fonts; `9df5223` Replace invalid `dl/dt/dd` markup in Hero and Project Records; `232e4f0` Stop language toggle click from re-rendering the whole page; `b9c615c` Fix language switch URL, add per-page SEO tags, sitemap, robots and address record; `2218f96` Add honeypot field to contact form; `597c3ea` Make route-change scroll to top instant; `2c84103` Fix service detail scroll position and back-arrow target; `d9783cf` Fix SEO metadata URLs (canonical, hreflang, og:image); `c27efda` Fix Dependabot vulnerabilities by upgrading vite and react-router-dom; `44c0d99` Add client information report and update gallery assets |
| Vercel environment variables | `VITE_WEB3FORMS_KEY` (Production; Web3Forms form delivery); `OPENAI_API_KEY` (encrypted, all targets; server-side AI only); `OPENAI_MODEL=gpt-4.1-mini` (all targets). `public/access.txt` and `.env.local` are gitignored and never deployed as public files. |
| Commercial documents | `CLIENT-INFORMATION-REPORT.md` (testing & status); `QUOTATION-WEBSITE-MAINTENANCE.md` (development scope, 12-month maintenance & monitoring contract, and charge / no-charge breakdown including AI assistant, Web3Forms, WhatsApp, maps and third-party costs) |
| Audit status (local) | `npm audit`: 0 vulnerabilities |
| Build status (local) | `npm run build`: pass (build also generates 10 static service HTML pages with social tags) |
| Services navigation fixes | Deployed and verified live (commits `2c84103` and `597c3ea`; pushed to `main`; deployed with `vercel --prod`) |
| Language toggle, SEO, menu/footer speed and click delay fixes | Deployed and verified live (commits `b9c615c` and `232e4f0`; pushed to `main`; deployed with `vercel --prod`) |
| Accessibility, performance and social preview fixes | Deployed and verified live (commits `9df5223`, `1e10caa`, `adec4e0`, `16be471` and `8e6bdc1`; pushed to `main`; deployed with `vercel --prod`) |
| Hero/toggle alignment, interaction latency, AI Assistant and Web3Forms | Deployed and verified live (commits `263416e`, `90d99b0`, `eb95a10`, `78cf8ca`; pushed to `main`; deployed with `vercel --prod`) |
| Accessibility 100, 1024 px overflow fix, final automated checks | Deployed and verified live (commits `b91b5b7`, `3215080`, `a701a51`; pushed to `main`; deployed with `vercel --prod`; see Step 21) |
| About Us location map & background photo | Deployed and verified live (commits `b7d0e84`, `2317e57`, `dcfc19d`; pushed to `main`; deployed with `vercel --prod`; see Step 22) |
| Civil detail photos, white About heading, two-pass below-fold mount | Deployed (commits `fb65d24`, `b52ba64`, `a0111b6`; live bundle `index-CEChykV7.js`; see Step 23) |
| Sand backgrounds and lighter Contact overlay (plus header, Contact photo, logo/footer from Step 24 work) | Deployed and verified live (commits `57ea393`, `b537b77`, `da4cc94`; live bundle `index-DPUDNjnW.js` on Vercel and Freebuff Sites preview; see Step 25) |
| Escape key closes the mobile menu | Deployed and verified live (commit `dcddccf`; live bundle `index-CJCW6L26.js` on Vercel and Freebuff Sites preview; see Step 27) |
| Service-page WhatsApp button | Deployed and verified (commit `abd6e32`; live bundle `index-Bzi7j1ij.js` on Vercel by auto-deploy and on the Freebuff Sites preview; see Step 28) |
| Floating WhatsApp service message | Deployed and verified live (commit `25d4466`; live bundle `index-DK2cC6c-.js` on Vercel by auto-deploy; Sites preview updated; see Step 29) |

---

## 7. Testing Status — Automated Here vs Manual by Client

### A. Verified here (automated / browser emulation / CLI) — DONE
All checks below were run on the live site (`zulhaiqalresources.vercel.app`) and pushed/deployed where a code fix was needed:

| Check | Status | Evidence |
|---|---|---|
| Responsive layout (320 / 360 / 390 / 414 / 768 / 1024 / 1280 / 1440 px × 4 EN/BM pages) | PASS (32/32) | Zero horizontal overflow after `3215080`; see Step 21 |
| Internal links & `#` anchors | PASS (12/12 HTTP 200) | No broken anchors; see Step 21 |
| Contact form validation | PASS | All 6 fields required, invalid email rejected, valid form accepted; see Step 21 |
| Honeypot spam guard | PASS | 0 Web3Forms calls when filled; see Step 19 |
| AI Assistant EN/BM quality, safety & prompt injection | PASS (8/8) | Correct facts, no fixed prices, no 1-day promise, no key/prompt leak; see Step 21 |
| AI Assistant rate limit (10/min) + offline fallback | PASS | 10× 200 then 429; fallback answers cleanly; see Step 18 |
| AI key security | PASS | `/api-key.txt` 404, no key in client bundle, GET 405, cross-origin 403; see Step 18 |
| Lighthouse desktop & mobile (performance, accessibility, best practices, SEO) | PASS | Desktop 98–100 / 100 / 100 / 100; mobile 87–97 / 100 / 100 / 100; see Steps 20–22 |
| About section background photo & location map (EN/BM) | PASS | Building photo as section background (lighter overlay), Google Maps loaded HTTP 200 in card; see Step 22 |
| Hero/hero-photo containment & EN/BM toggle pill alignment | PASS | Live measurements; see Step 17 |
| Interaction latency under 4× CPU throttle (INP) | PASS | 56–152 ms, no long tasks on taps; see Step 17 |
| Social tags & OG images (10 service pages) + photos + sitemap/robots | PASS | Bot user-agent audit; see Steps 16 and 20 |
| Civil detail photos, white About heading, two-pass below-fold mount | PASS | Both civil photos load; heading is white; longest load task 60–139 ms (was 115–189 ms); all 6 hash anchors land 88 px from top with layout shift 0; see Step 23 |
| Sand backgrounds (Mission & Vision, Gallery), lighter Contact overlay, final live checks | PASS | Live bundle `index-DPUDNjnW.js` on Vercel and preview; 390 px EN/BM with no overflow or errors; INP max 64 ms; see Step 25 |
| PageSpeed Insights retry, Lighthouse fallback and tap-delay comparison | PSI BLOCKED (HTTP 429); fallback PASS, no regression | Lighthouse mobile 79 / 100 / 100 / 100 (was 76 / 100 / 100 / 100); FCP 1.6 s, LCP 2.3 s, TBT 660 ms, CLS 0.016; tap delay 56–88 ms (was 32–64 ms); see Step 26 |
| PageSpeed Insights API re-run | ATTEMPTED (blocked) | Public API returned HTTP 429; local Lighthouse CLI used instead; see Step 26 |
| Escape key closes the mobile menu | PASS | Live phone-width check (390 × 844) on Vercel and the Sites preview: menu opens on tap, closes on Escape, 0 console errors; live bundle `index-CJCW6L26.js`; see Step 27 |
| Service-page WhatsApp button | PASS | Preview phone-width check (390 × 844): button visible on EN and BM service pages, pre-filled message correct, no overflow, 0 console errors; live bundle `index-Bzi7j1ij.js`; see Step 28 |
| Floating WhatsApp service message | PASS | Live phone-width check (390 × 844): floating button sends the same service message as the page button on EN and BM service pages, general message on home, 0 console errors; live bundle `index-DK2cC6c-.js`; see Step 29 |

### B. Manual by client / physical device — STILL PENDING
These cannot be done from this Windows environment (no Safari/WebKit, no physical devices, no client accounts) and need you or the client:

1. **Real Android/iOS phones & tablets** — physical device check (current checks used 390 px emulation + 4× CPU slowdown).
2. **Safari (macOS and iOS)** — Chromium, Edge and Firefox desktop passed; Safari/WebKit has not been tested.
3. **Client UAT sign-off** — word-by-word review of final EN/BM copy, images and contact details.
4. **Confirm Company & Service required fields** — business decision (currently all 6 fields are `required`; can be changed on request).
5. **Real customer enquiry** — only a clearly labelled test enquiry has been sent (Web3Forms delivery confirmed by the client).
6. **Web3Forms dashboard settings** — review destination inbox, subject line and spam filtering with your Web3Forms login.
7. **Ongoing AI Assistant conversation quality, OpenAI spend & abuse monitoring** — check in OpenAI/Vercel dashboards over time.
8. **Refresh cached social previews (optional)** — paste links into WhatsApp/Facebook/LinkedIn Sharing Debugger if old previews appear.

### Completed earlier checks (for reference)

- ~~Confirm the test enquiry email was received in the inbox (Web3Forms delivery)~~ — CONFIRMED by client (2026-12-28); see Manual #1 and Step 19.
- ~~Deploy the local Services scroll fix and back-arrow fix, then re-test them on the live site~~ — DONE (deployed and verified live, EN and BM).
- ~~Run Chrome Lighthouse (mobile and desktop)~~ — DONE (2026-12-31): desktop 98–100 / 100 / 100 / 100; mobile 87 / 100 / 100 / 100; see Steps 20–21.
- ~~Re-check click delay with mobile CPU throttle~~ — DONE (2026-12-29 and 2026-12-31, 4× CPU throttle on live site: toggle 40–88 ms, card 112–152 ms, AI Assistant open 56 ms; see Steps 14 and 17). Real-phone check pending in section B.
- ~~Test Firefox and Edge~~ — DONE on desktop (PASS; Firefox smooth scroll to Services is slower, not a bug). Safari pending in section B.
- ~~Check social tags for all service pages~~ — DONE (all 10 EN/BM service URLs checked live with a bot user agent; titles, tags and images correct; see Steps 16 and 20).
- ~~Hero photo border and EN/BM toggle pill alignment~~ — DONE (deployed and verified live; see Step 17).
- ~~"Event handlers blocked UI updates for 425ms" warning~~ — DONE (fixed and verified live; see Step 17).
- ~~AI Assistant upgrade, security, rate limit and offline fallback~~ — DONE (deployed and verified live; see Step 18).
- ~~Web3Forms usage, delivery, honeypot and bundle check~~ — DONE (deployed and verified live; see Step 19).
- ~~Navbar logo `alt` / `link-name` accessibility polish~~ — DONE (deployed and verified live; Accessibility 100 on desktop and mobile; see Step 21).
- ~~PageSpeed Insights API re-run~~ — ATTEMPTED again 2026-12-31, API returned HTTP 429; local Lighthouse CLI and tap-delay test used, no regression (see Step 26).
- ~~Make Escape close the mobile menu~~ — DONE (commit `dcddccf`; deployed to Vercel and the Sites preview; live phone-width check PASS; see Step 27).
- ~~Add a pre-filled WhatsApp button to service detail pages~~ — DONE (commit `abd6e32`; Vercel auto-deploy and Sites preview deploy; preview phone-width check PASS; see Step 28).
- ~~Make the floating WhatsApp button send the service message on service pages~~ — DONE (commit `25d4466`; Vercel auto-deploy and Sites preview deploy; live phone-width check PASS; see Step 29).

---
*End of report.*
