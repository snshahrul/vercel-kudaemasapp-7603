# Client Information & Website Test Report

**Project:** Zulhaiqal Resources Website  
**Live URL:** https://zulhaiqalresources.vercel.app  
**Report Date:** 2026-12-28 (updated after step-by-step testing, Services navigation fix deploy and live verification, mobile viewport check, and live metadata re-check)  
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
- Mobile viewport check (local preview, 375 px wide): no horizontal overflow on home or service detail page; 5 service cards fit the screen; browser console has no errors. PASS.
- Real mobile/tablet device testing still recommended.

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
- Live re-check (2026-12-28): title, meta description, canonical, hreflang (`en`, `ms`, `x-default`) and `og:*` tags are correct; `og:image` (`/gallery/hero-specialisation.webp`) returns HTTP 200 with type `image/webp`. PASS.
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
| Service detail page opened at the bottom of the page | FIXED (deployed, verified live) | `src/App.jsx`: scroll to top on route change; still scrolls to the hash section when the URL has one. Follow-up (`597c3ea`) uses instant scroll so the page lands at top at once. Verified on live site (EN and BM). |
| Service detail back arrow sometimes returned to About Us | FIXED (deployed, verified live) | `src/components/ServiceDetail.jsx`: back arrow is now a link to `${base}#services` (EN and BM) instead of browser history back. Verified on live site (EN and BM). |
| Mobile viewport check (375 px) | PASS (local) | No horizontal overflow on home or detail page; 5 cards fit; no console errors. Real device testing still pending. |
| Live metadata re-check | PASS | Title, description, canonical, hreflang and OG tags correct; `og:image` returns HTTP 200. |

---

## 6. Deployment / Repo Status

| Item | Details |
|---|---|
| GitHub Repo | https://github.com/snshahrul/vercel-kudaemasapp-7603 (branch: `main`) |
| Vercel Project | `zulhaiqalresources` |
| Production URL | https://zulhaiqalresources.vercel.app |
| Recent commits | `597c3ea` Make route-change scroll to top instant; `2c84103` Fix service detail scroll position and back-arrow target; `d9783cf` Fix SEO metadata URLs (canonical, hreflang, og:image); `c27efda` Fix Dependabot vulnerabilities by upgrading vite and react-router-dom; `44c0d99` Add client information report and update gallery assets |
| Audit status (local) | `npm audit`: 0 vulnerabilities |
| Build status (local) | `npm run build`: pass |
| Services navigation fixes | Deployed and verified live (commits `2c84103` and `597c3ea`; pushed to `main`; deployed with `vercel --prod`) |

---

## 7. Remaining Manual Checks (Recommended)

- ~~Confirm the test enquiry email was received in the inbox (Web3Forms delivery)~~ — CONFIRMED by client (2026-12-28).
- ~~Deploy the local Services scroll fix and back-arrow fix, then re-test them on the live site~~ — DONE (deployed and verified on live site, EN and BM).
- Run PageSpeed Insights / Chrome Lighthouse (mobile + desktop) for CWV (INP/LCP/CLS). *(Attempted PSI API from shell: 429 rate-limited; `browser.lighthouse` unavailable in this runtime.)*
- Test on real mobile devices and Safari/Firefox/Edge.
- Validate social sharing preview rendering in WhatsApp/Facebook/LinkedIn debuggers (OG tags/canonical/image URL were validated as correct/reachable).
- Client UAT sign-off for final EN/BM content.

---
*End of report.*
