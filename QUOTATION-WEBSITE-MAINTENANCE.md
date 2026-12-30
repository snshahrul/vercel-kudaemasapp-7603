# Website Development & 12-Month Maintenance Quotation

**Quotation No:** ZR-QUO-2026-001  
**Date:** 31 December 2026  
**Valid Until:** 30 January 2027  
**Prepared by:** [Service Provider / Developer Name — edit before sending]  
**Prepared for:** ZULHAIQAL RESOURCES  
**Project:** Bilingual (EN/BM) Company Website + AI Assistant + 1-Year Maintenance & Monitoring  
**Live Site:** https://zulhaiqalresources.vercel.app  
**Currency:** MYR (Ringgit Malaysia)

> **Note for the sender:** The rates below are recommended/indicative figures based on the delivered scope in `CLIENT-INFORMATION-REPORT.md`. Adjust the provider name, amounts, and payment terms before issuing to the client. Items marked **"Direct client cost — no markup"** are paid by the client to the third party, not to us.

---

## 1. Scope Summary

This quotation covers (A) all website development, integration, optimisation and deployment work already delivered, and (B) a **12-month website maintenance and monitoring contract** from **1 January 2027 to 31 December 2027**.

The website is a bilingual English / Bahasa Melayu corporate site for ZULHAIQAL RESOURCES with 5 core services, individual service detail pages, gallery, company credentials, contact/enquiry form with WhatsApp and Web3Forms delivery, a server-side AI assistant, SEO/social metadata, a Google Maps location card, and a documented test report.

---

## 2. Part A — Development & Setup (Delivered)

| # | Item | Details | Charge (MYR) |
|---|---|---|---|
| A1 | Website design & front-end development | Responsive bilingual EN/BM home page, About, 5 service boxes (04/05 centered), Mission/Vision, Credentials, Project Records, Gallery, Contact, footer; React + Vite | 2,500.00 |
| A2 | Bilingual content & service detail pages | EN/BM copy across the site; 5 service detail routes (`/en/services/:slug`, `/bm/services/:slug`) with bilingual scope lists and photos | 800.00 |
| A3 | AI Assistant (server-side) | `api/chat.js` Vercel function, OpenAI `gpt-4.1-mini` via encrypted `OPENAI_API_KEY`, company-fact system prompt, same-origin guard, 10 req/min/IP rate limit, 600-char/8-message/240-token caps, offline bilingual keyword fallback, key removed from `public/` | 700.00 |
| A4 | Enquiry form, WhatsApp & Web3Forms | 6 required fields + hidden honeypot, `wa.me/60173670403` prefilled message, parallel `api.web3forms.com/submit` delivery, success/error states, `startTransition`, `noopener,noreferrer` | 400.00 |
| A5 | SEO, social previews & location map | Canonical, hreflang (en/ms/x-default), OG/Twitter tags, 10 static service HTML pages with own social tags and 1200×630 previews, `sitemap.xml`, `robots.txt`, About section background photo + Google Maps embed | 600.00 |
| A6 | Performance, accessibility & security | Hero image preload, lazy below-fold mounting, self-hosted fonts, INP fix (all interactions 56–152 ms under 4× CPU throttle), Lighthouse Accessibility 100, zero vulnerabilities, no public secrets | 300.00 |
| A7 | Deployment, testing & handover | GitHub `main`, Vercel production env setup & deploy, EN/BM + desktop/mobile/Edge/Firefox checks, `CLIENT-INFORMATION-REPORT.md` | 200.00 |
| | **Part A Subtotal (one-time)** | | **RM 5,500.00** |

> If the development fee has already been settled, mark Part A as **PAID** and invoice only Part B.

---

## 3. Part B — 12-Month Website Maintenance & Monitoring Contract

**Term:** 1 January 2027 – 31 December 2027 (renewable annually)  
**Fee:** **RM 350.00 / month × 12 = RM 4,200.00 / year**  
**Annual prepayment option:** **RM 3,900.00 / year** (save RM 300.00)

| # | Included Maintenance Item | Frequency / Commitment |
|---|---|---|
| B1 | **Uptime & availability monitoring** — automated live checks of home, EN/BM routes and `/api/chat` | Daily automated check; alert investigation within 1 business day |
| B2 | **Enquiry delivery monitoring** — verify contact form → Web3Forms email + WhatsApp `wa.me` link still working | Weekly test submission; immediate fix if delivery fails |
| B3 | **AI Assistant health & quality** — verify `/api/chat` 200 response, EN/BM answers, 10 req/min limit, offline fallback, no key leakage | Weekly health check + monthly answer spot-check |
| B4 | **Security & dependency updates** — `npm audit`, React/Vite/package patching, review of same-origin/rate-limit guards and env variables | Monthly; critical fixes applied promptly |
| B5 | **Hosting & deployment management** — Vercel deployment status, `vercel.json` rewrites, GitHub `main` backup/version history, rollback support | As needed; monthly verification |
| B6 | **Performance & Core Web Vitals** — Lighthouse desktop/mobile run, INP/LCP/CLS and broken-image/link check | Monthly; keep scores green |
| B7 | **Content updates** — text corrections, photo swaps, service/address/hours updates in EN and/or BM | Up to **2 hours per month** included; extra hours billed at RM 80/hour |
| B8 | **Monthly maintenance report** — uptime, form/AI checks, updates made, third-party costs/usage notes | Once per month |
| B9 | **Support & response** — WhatsApp or email support during business hours | Response within **1 business day** (Mon–Fri, 9am–6pm); not a 24/7 on-call service |

---

## 4. What We Charge vs What We Do NOT Charge

This section makes the commercial boundary explicit so there are no surprises.

### 4.1 Included in our fee — **RM 0 extra to the client**

| Item | Who pays | Notes |
|---|---|---|
| Web3Forms form submission service (free tier) | **No charge by us** | Client owns the Web3Forms account and `VITE_WEB3FORMS_KEY`. No reseller markup. If enquiry volume later exceeds Web3Forms' free tier, any paid plan is billed **directly by Web3Forms to the client**. |
| WhatsApp enquiry link (`wa.me/60173670403`) | **No charge by us** | Standard click-to-chat link, no per-message fee, no API key. (WhatsApp Business API / Meta verification, if ever required, is a separate direct cost.) |
| Google Maps embed in About section | **No charge by us** | No Google Maps API key or billing required for the standard embedded map. |
| AI Assistant setup, system prompt, guards & offline fallback | **Included in A3 / maintained in B** | We configure, secure and monitor it; we do **not** charge per chat message or add a markup on OpenAI usage. |
| Offline bilingual keyword fallback answers | **RM 0** | Built into the site; answers still work if the AI endpoint is unavailable or rate-limited. |
| Vercel hosting setup, SSL certificate, SPA rewrites, static bandwidth on free/Hobby tier | **No charge by us** | SSL is automatic. See the commercial note on Vercel Pro below. |
| GitHub private/public repository & version history | **No charge by us** | Source code remains in the client's `snshahrul/vercel-kudaemasapp-7603` repo. |
| Minor fixes, typo corrections, photo swaps within the 2 hrs/month allowance | **Included in B7** | No extra charge. |
| Daily monitoring, weekly form/AI tests, monthly Lighthouse & report | **Included in Part B** | No separate monitoring-tool fee. |

### 4.2 Client's direct third-party costs — **paid directly, ZERO markup by us**

| Item | Estimated Cost | Why / When |
|---|---|---|
| **OpenAI API usage (AI Assistant)** | **~RM 20–80 / month** (indicative, usage-based) | `gpt-4.1-mini` runs on the client's own OpenAI account with the client's `OPENAI_API_KEY`. Billed directly by OpenAI per token; we do not resell or mark up. Usage is protected by a 10 req/min/IP limit, 600-char input cap, 8-message history and 240-token reply cap. |
| **Vercel Pro (recommended for commercial use)** | **~USD 20 / user / month** (~RM 90/month), billed directly by Vercel | Vercel's free Hobby plan is intended for personal/non-commercial use. For a company website, we recommend Pro for commercial terms, higher usage limits and team access. No markup — client subscribes directly. If the client stays on Hobby, we do not charge for it, but usage limits apply. |
| **Domain name renewal** (e.g. `zulhaiqalresources.online`) | Actual registrar price | Paid directly to the registrar; no markup. The `zulhaiqalresources.vercel.app` URL is free. |
| **Web3Forms paid plan** (only if free tier is exceeded) | Per Web3Forms pricing | Paid directly by the client; no markup. |
| **Google Workspace / custom email hosting** | Per provider | Optional; current contact email is `zulhaiqalresources01@gmail.com`. |
| **WhatsApp Business API / Meta verification** | Per Meta/BSP pricing | Only if the client later wants automated WhatsApp messaging beyond the current click-to-chat link. |

### 4.3 NOT included / chargeable separately if requested later

| Item | Treatment |
|---|---|
| New pages, new service categories, new language, major redesign / rebrand | Quoted separately before work starts |
| E-commerce, payment gateway, online booking/quotation engine, client portal, database/CRM/ERP integration | Quoted separately |
| Professional copywriting, translation or content creation from scratch | Quoted separately |
| Stock photo / licensed asset purchases | Client's direct cost, no markup |
| 24/7 on-call support, after-hours or public-holiday emergency response | Optional separate retainer |
| Content updates beyond 2 hours/month | **RM 80 / hour** |
| Penetration testing, formal compliance audit, load/stress testing | Quoted separately |
| Paid advertising, SEO campaigns, social media management | Not included |
| Increasing AI rate limits, upgrading model, or building custom AI features | Quoted separately; API cost remains direct to client |
| Migration to another hosting provider | Quoted separately |

**In short:** we charge for **our development work, ongoing maintenance/monitoring, and extra hours/new features**. We do **not** charge for Web3Forms, WhatsApp links, Google Maps, SSL, the AI assistant's setup/fallback, or any third-party subscription — and we add **0% markup** on anything the client pays directly (OpenAI, Vercel, domain, Web3Forms paid tier).

---

## 5. Totals & Payment Terms

| Option | Part A (One-time) | Part B (12 months) | Total |
|---|---:|---:|---:|
| **Monthly maintenance** | RM 5,500.00 | RM 4,200.00 (RM 350 × 12) | **RM 9,700.00** |
| **Annual prepayment** (save RM 300) | RM 5,500.00 | RM 3,900.00 | **RM 9,400.00** |
| **If Part A already paid** | RM 0.00 (PAID) | RM 4,200.00 or RM 3,900.00 | **RM 4,200.00 / RM 3,900.00** |

**Payment terms (suggested):**
- Part A: 50% deposit, 50% upon handover (or mark PAID if already settled).
- Part B: monthly in advance, or full 12 months in advance for the discounted rate.
- Payment method: bank transfer to [Provider Bank / Account Details].
- Third-party accounts (OpenAI, Vercel, Web3Forms, domain) are registered in the client's name and billed directly to the client.

---

## 6. Assumptions & Handover

- The client holds and maintains the accounts for GitHub, Vercel, OpenAI, Web3Forms and the domain, with the service provider granted collaborator/admin access for maintenance.
- AI answers are limited to the verified company facts in `api/chat.js`; the client should review any business details (pricing, warranties, timelines) before publishing.
- Maintenance SLA is business hours (Mon–Fri, 9am–6pm MYT), response within 1 business day; it is not a 24/7 emergency service.
- **Handover package:** GitHub repository access, Vercel project access, `CLIENT-INFORMATION-REPORT.md`, `QUOTATION-WEBSITE-MAINTENANCE.md`, env-variable checklist (keys never stored in `public/`), and this scope document.

---

## 7. Acceptance

| | |
|---|---|
| **Service Provider** | **Client — ZULHAIQAL RESOURCES** |
| Name: ______________________ | Name: ______________________ |
| Signature: _________________ | Signature: _________________ |
| Date: _____________________ | Date: _____________________ |

---
*This quotation is valid for 30 days from the date above. Third-party prices are indicative and subject to the respective provider's current pricing.*
