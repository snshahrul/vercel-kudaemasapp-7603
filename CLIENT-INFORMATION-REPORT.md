# Client Information & Website Test Report

**Project:** Zulhaiqal Resources Website  
**Live URL:** https://zulhaiqalresources.vercel.app  
**Report Date:** 2026-12-28  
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
| CIDB Grades / Categories | B – BO4, CE – CE21, ME – M15 |
| KKM (MOF) Registration | 357-0002409681 |
| Office Address | Menara Arina Uniti, Unit 12-01A, Tingkat 12, Jalan Raja Muda Abdul Aziz, Kampung Bharu, 50300 Kuala Lumpur |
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

## 3. Website Pages / Sections Checked

| Item | URL / Section | Result |
|---|---|---|
| Home (EN) | https://zulhaiqalresources.vercel.app/en | ✅ Loads correctly |
| Home (BM) | https://zulhaiqalresources.vercel.app/bm/ | ✅ Loads correctly, BM content displays |
| Services section | Home → #services | ✅ 5 service cards displayed; last 2 cards centered |
| Electrical detail | /en/services/electrical-engineering-work | ✅ Page loads (link verified) |
| Civil detail | /en/services/civil-engineering-work | ✅ Page loads (link verified) |
| Mechanical detail | /en/services/mechanical-engineering-work | ✅ Loads; 2 photos displayed (`ps2.webp`, `ps3.webp`) |
| Supply detail | /en/services/supply | ✅ Loads; 2 photos displayed (`ac1.jpeg`, `electrical assessories.jpeg`) |
| Cleaning Services detail | /en/services/cleaning-services | ✅ Loads; 2 photos displayed (`cl1.jpeg`, `cl2.jpeg`) |
| BM Mechanical detail | /bm/services/mechanical-engineering-work | ✅ BM heading/content/photos display correctly |
| Gallery | Home → #gallery | ✅ Images load (including lazy-loaded gallery images) |
| Contact section | Home → #contact | ✅ Form renders (Name, Company, Email, Phone, Service, Message, Send Enquiry) |
| WhatsApp CTA | Floating/contact links | ✅ WhatsApp link/button present (not submitted) |
| Language toggle | EN/BM | ✅ Switches language/routes correctly |

---

## 4. Technical / Browser Test Results

| Check | Result | Notes |
|---|---|---|
| Console errors (home page load) | ✅ No console errors observed | Checked via browser console (error level) |
| Page title (live) | ✅ Correct | "ZULHAIQAL RESOURCES — Electrical, Mechanical & Civil Contractor G1 \| Kuala Lumpur" |
| Meta description (live) | ✅ Correct | Contains CIDB G1/KKM/SSM and service summary |
| Service card count | ✅ 5 cards | Matches requested removal of box 06 |
| Service detail images (tested pages) | ✅ Loaded | Mechanical/Supply/Cleaning detail images returned `complete` with valid natural dimensions |
| Gallery images | ✅ Loaded | Gallery images load when scrolled into view (lazy loading) |
| Contact form UI | ✅ Renders | Submission not executed during test (to avoid sending real enquiry) |
| Navigation/routing | ✅ Working | EN/BM routes and service detail routes resolve correctly |

---

## 5. Issues Found & Fixed During This Check

| Issue | Status | Fix |
|---|---|---|
| Page title/meta/OG description showed `?` instead of em dash (`—`) | ✅ Fixed | Updated `index.html`, rebuilt, deployed to Vercel, pushed to GitHub (`main`, commit `dfa66e4`) |
| INP (Interaction to Next Paint) risk areas (earlier Vercel comment request) | ✅ Improved | Throttled navbar scroll handler (rAF), shared `IntersectionObserver` for reveal animations, deferred language-switch state update with `startTransition`, removed always-on `will-change`, added image decoding/loading hints; deployed + pushed (`main`, commit `27c62f5`) |

---

## 6. Deployment / Repo Status

| Item | Details |
|---|---|
| GitHub Repo | https://github.com/snshahrul/vercel-kudaemasapp-7603 (branch: `main`) |
| Vercel Project | `zulhaiqalresources` |
| Production URL | https://zulhaiqalresources.vercel.app |
| Latest pushed commits (this session) | `27c62f5` Improve INP: throttle scroll, defer UI updates, optimize images; `dfa66e4` Fix em dash in page title and meta tags |
| Working tree note | Local uncommitted gallery files exist (`public/gallery/cl2.jpeg`, `public/gallery/ps3.webp`, `public/gallery/ps3.png`) — left untouched |

---

## 7. Recommendations (Optional Next Steps)

- **Replace placeholder OG image/domain** in `index.html` (`https://yourdomain.com/...`) with the real domain and a real `og-image.jpg` for better social sharing/SEO.
- **Submit a real test enquiry** (controlled) to confirm Web3Forms email delivery end-to-end in production (WhatsApp open was not triggered by automated test submission).
- **Run Vercel Speed Insights / Lighthouse** after deployment propagates to confirm INP improvement on real-user/mobile data.
- **Review GitHub Dependabot alerts** (14 vulnerabilities reported on GitHub; not changed in this session).

---

*End of report.*