# Client Information & Website Test Report

**Project:** Zulhaiqal Resources Website  
**Live URL:** https://zulhaiqalresources.vercel.app  
**Report Date:** 2026-12-28 (updated after step-by-step testing)  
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
| CIDB Grades / Categories | B ? BO4, CE ? CE21, ME ? M15 |
| KKM (MOF) Registration | 357-0002409681 |
| Office Address | Menara Arina Uniti, Unit 12-01A, Tingkat 12, Jalan Raja Muda Abdul Aziz, Kampung Bharu, 50300 Kuala Lumpur |
| Phone / WhatsApp | 017-367 0403 (+60 17-367 0403) |
| Email | zulhaiqalresources01@gmail.com |
| Bank Details | CIMB Bank ? 8604662686 (ZULHAIQAL RESOURCES) |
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

### Step 1 ? Smoke Test (Live)
**Result: PASS**
- Live site loads (`/en`).
- No browser console errors observed (error level).
- Hero/title/navigation/service cards/contact form/WhatsApp link render.

### Step 2 ? Functional Testing
**Result: PASS (with note)**
- EN/BM routes work (`/en`, `/bm`).
- Service detail routes work (all 5 services, EN; sampled BM pages).
- Direct detail URL load works (SPA rewrite).
- Unknown route fallback works (`/en/does-not-exist` -> `/en`).
- Contact links validated: `tel:+60173670403`, `mailto:zulhaiqalresources01@gmail.com`, `wa.me/60173670403`.
- Contact form fields accept input and required validation attributes are present.
- Real enquiry submission was tested (see Step 12 / Manual #1 retest).

**Note:** Form currently requires Company and Service fields (confirm intended).

### Step 3 ? Content & Localization (EN/BM)
**Result: PASS (spot-checked)**
- EN/BM content renders and switches correctly.
- Service detail content/photos matched on tested EN/BM pages.
- Company details (SSM/CIDB/KKM/address/contact/bank) present on site.
- Final word-by-word BM/EN client sign-off still recommended.

### Step 4 ? UI / Visual Testing
**Result: PASS (spot-checked)**
- 5 service boxes displayed; last 2 centered.
- Detail page photos load:
  - Mechanical: `ps2.webp`, `ps3.webp`
  - Supply: `ac1.jpeg`, `electrical assessories.jpeg`
  - Cleaning: `cl1.jpeg`, `cl2.jpeg`
- Gallery images load (lazy-loaded on scroll).

### Step 5 ? Responsive / Layout Check
**Result: PASS (basic automated check)**
- No horizontal overflow detected on tested desktop viewport.
- Manual mobile/tablet device testing still recommended.

### Step 6 ? Cross-Browser Testing
**Result: PARTIAL**
- Tested in OpenCode browser (Chromium-based): PASS.
- Manual testing still needed: Safari (macOS/iOS), Firefox, Edge, Android Chrome.

### Step 7 ? Performance Testing
**Result: PARTIAL**
- `npm run build` passes.
- INP improvement fixes applied (throttled scroll handler, shared reveal observer, deferred language state update, image loading/decoding hints).
- Lighthouse not available in this browser runtime; manual PageSpeed Insights / Vercel Speed Insights / Chrome Lighthouse still needed.

### Step 8 ? Accessibility (Basic Check)
**Result: PASS (basic)**
- `html lang` present (`en` on EN page).
- No unnamed buttons/links detected by automated DOM check.
- Heading structure present.
- One decorative image uses empty alt (`mission-vision.jpeg`) which is acceptable for decorative background use.

### Step 9 ? SEO & Metadata
**Result: PASS (after fix)**
- Title/meta description present and correct.
- Hreflang tags present.
- Canonical added.
- Placeholder `yourdomain.com` URLs replaced with production URLs.
- `og:image` set to a real production image URL (`/gallery/hero-specialisation.webp`).
- Social preview validation still recommended.

### Step 10 ? Security & Basic Technical Checks
**Result: PASS**
- `npm audit`: 0 vulnerabilities.
- `npm run build`: passes.
- `public/access.txt` is ignored and not tracked by git (local file still exists; keep private/delete when no longer needed).
- SPA rewrites/direct route load confirmed.

### Step 11 ? Regression Testing
**Result: PASS (key fixes)**
- Enquiry form UI works.
- Service detail routing works (including direct URL).
- Service box 06 remains removed (5 cards).
- Mechanical/Supply/Cleaning photos load.
- EN/BM toggle works.

### Step 12 ? UAT (Client Acceptance)
**Result: PENDING**
- Client to confirm final EN/BM copy, images, contact details, and real enquiry flow (Web3Forms email + WhatsApp).

### Manual #1 ? Real Enquiry Submission (Retest)
**Result: PASS (site flow) / PARTIAL (delivery confirmation pending)**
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
- **Still pending manual confirmation:** Web3Forms email was actually received in the inbox (cannot be verified from this environment).

---

## 4. Website Pages / Sections Checked (Summary)

| Item | URL / Section | Result |
|---|---|---|
| Home (EN) | https://zulhaiqalresources.vercel.app/en | PASS |
| Home (BM) | https://zulhaiqalresources.vercel.app/bm/ | PASS |
| Services section | Home -> #services | PASS (5 cards; last 2 centered) |
| Electrical detail | /en/services/electrical-engineering-work | PASS |
| Civil detail | /en/services/civil-engineering-work | PASS |
| Mechanical detail | /en/services/mechanical-engineering-work | PASS (2 photos load) |
| Supply detail | /en/services/supply | PASS (2 photos load) |
| Cleaning Services detail | /en/services/cleaning-services | PASS (2 photos load) |
| BM Supply detail | /bm/services/supply | PASS |
| BM Cleaning detail | /bm/services/cleaning-services | PASS |
| BM Mechanical detail | /bm/services/mechanical-engineering-work | PASS |
| Gallery | Home -> #gallery | PASS (images load/lazy-load) |
| Contact section | Home -> #contact | PASS (form renders; submission not sent) |
| WhatsApp CTA | Floating/contact links | PASS (link present) |
| Language toggle | EN/BM | PASS |

---

## 5. Issues Found & Fixed During Testing

| Issue | Status | Fix |
|---|---|---|
| Page title/meta/OG description showed `?` instead of em dash (`?`) | FIXED | Updated `index.html`, rebuilt, deployed, pushed (`main`, `dfa66e4`) |
| INP risk areas (scroll/render work) | IMPROVED | Throttled navbar scroll handler (rAF), shared `IntersectionObserver` for reveals, deferred language switch with `startTransition`, removed always-on `will-change`, image loading/decoding hints; deployed/pushed (`main`, `27c62f5`) |
| SEO metadata placeholders (`yourdomain.com`) / missing canonical | FIXED | Replaced with production URLs, added canonical, set real `og:image`; built/deployed/pushed (`main`, `d9783cf`) |
| GitHub Dependabot vulnerabilities (reported on push) | FIXED (code) | Upgraded `vite` and `react-router-dom`, updated lockfile, `npm audit` now 0 vulnerabilities, build passes; pushed (`main`, `c27efda`) |

| Live enquiry form failed ("Something went wrong") during manual retest | FIXED (config) | Added missing `VITE_WEB3FORMS_KEY` in Vercel Production env and redeployed; retest now shows success message + WhatsApp link (email delivery still needs inbox confirmation) |

| SEO metadata on live pointed to wrong domain (`zulhaiqalresources.online`) / broken OG image / missing canonical (and local title had mojibake dashes) | FIXED | Updated `index.html` metadata to production `https://zulhaiqalresources.vercel.app` URLs, added canonical, set `og:image` to reachable `/gallery/hero-specialisation.webp`, fixed title/meta dashes; rebuilt, deployed, pushed (`main`, `99a08fd`) |

---

## 6. Deployment / Repo Status

| Item | Details |
|---|---|
| GitHub Repo | https://github.com/snshahrul/vercel-kudaemasapp-7603 (branch: `main`) |
| Vercel Project | `zulhaiqalresources` |
| Production URL | https://zulhaiqalresources.vercel.app |
| Recent commits | `d9783cf` Fix SEO metadata URLs (canonical, hreflang, og:image); `c27efda` Fix Dependabot vulnerabilities by upgrading vite and react-router-dom; `44c0d99` Add client information report and update gallery assets |
| Audit status (local) | `npm audit`: 0 vulnerabilities |
| Build status (local) | `npm run build`: pass |

---

## 7. Remaining Manual Checks (Recommended)

- Confirm the test enquiry email was received in the inbox (Web3Forms delivery) and mark as "received/ignored".
- Run PageSpeed Insights / Chrome Lighthouse (mobile + desktop) for CWV (INP/LCP/CLS). *(Attempted PSI API from shell: 429 rate-limited; `browser.lighthouse` unavailable in this runtime.)*
- Test on real mobile devices and Safari/Firefox/Edge.
- Validate social sharing preview rendering in WhatsApp/Facebook/LinkedIn debuggers (OG tags/canonical/image URL were validated as correct/reachable).
- Client UAT sign-off for final EN/BM content.

---
*End of report.*
