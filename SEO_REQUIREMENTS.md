# SEO & Content Requirements Checklist

This file tracks what is already configured for **Code By Jerry** (freelance full-stack developer) and what information/assets are needed before building dedicated SEO landing pages and case studies.

---

## 1. Already Configured (Current Baseline)
- **Positioning:** Updated from `"Full-Stack Product Engineer"` / `"Studio"` to **Freelance Full-Stack Developer** (`content/site.ts`, `app/layout.tsx`, `app/opengraph-image.tsx`).
- **Target Cities & Region:** **Bangalore, Chennai, Coimbatore, Tiruppur, and Tamil Nadu** added across page metadata, hero/contact copy, and JSON-LD `areaServed`.
- **Target Niches:** E-commerce & Shopify stores, fashion brand websites, business websites & branding, business operations software, and mobile apps for business added to metadata, copy, and JSON-LD `knowsAbout` / `Service`.
- **Schema (`app/layout.tsx`):** `Person` + `Service` `@graph` (avoids agency/company framing).
- **Technical SEO Files:** `app/sitemap.ts` (`/` and `/work`), `app/robots.ts`, `app/opengraph-image.tsx`, `app/icon.svg`, and canonical URLs.

---

## 2. Information Needed From You (Next Phase)

### A. Mobile App & Branding Proof
Right now, the 16 portfolio items focus mainly on web/e-commerce/operations (`Aaran Billing`). To rank credibly for **"mobile app for business"** and **"branding"**, please provide:
- [ ] **1–2 Mobile App Projects** (React Native / iOS / Android):
  - App name & client industry
  - Live Play Store / App Store link (or mark as internal business app)
  - 1–2 sentence summary of what it does (e.g., inventory, field sales, delivery tracking, customer ordering)
  - 1 screenshot or app mockup image (if available)
- [ ] **1–2 Branding / Business Identity Projects**:
  - Project name & what branding deliverables you built alongside the website (visual system, typography, storefront art direction)

### B. Dedicated SEO Landing Pages (Decision)
Choose which dedicated landing pages you want created next (avoiding thin duplicate city-only pages):
- [ ] `/ecommerce-fashion-websites` — E-commerce, Shopify & fashion/apparel brand websites (backed by Tilde, Mikazo, Weblanks, Fitobee, onlybambuu, Sri Shanmuga Silks, Lotus International, Krishna Hosierys, Baybee)
- [ ] `/business-operations-mobile-apps` — Custom business web apps, operations/billing systems & mobile apps (backed by Aaran Billing, JippyMart, Area24One, Atha Constructions)
- [ ] `/business-websites-branding` — Business websites & brand-led digital presence across Bangalore, Chennai, Coimbatore & Tamil Nadu

### C. Case Study Details (Optional but High Ranking Impact)
For your top 4 featured builds (`Tilde`, `Mikazo Watches`, `Atha Constructions`, `Weblanks`) plus `Aaran Billing`:
- [ ] **Problem / Goal:** What the business needed before launch
- [ ] **What You Built:** Key technical features (e.g., Atha plot-size cost estimator, Tilde/Shopify checkout & speed work, Aaran Billing workflows)
- [ ] **Outcome / Metrics:** Any real numbers you can share (load time, Lighthouse score, order/enquiry growth)
- [ ] **Client Quote (optional):** Short 1–2 sentence testimonial with client name & role

### D. Analytics, Search Console & Pre-Launch Checks
- [ ] **Google Search Console verification token** (for `verification.google` in `app/layout.tsx`)
- [ ] **Analytics ID** (GA4 `G-...` or Plausible/Umami, if you want tracking wired in)
- [ ] **Phone number verification:** Confirm whether `+91 70929236243` (11 digits after `+91` in `content/site.ts`) is intentional or has an extra digit
- [ ] **SplitForms live test:** Submit one test enquiry after deployment and verify it lands in your inbox (`hello@codebyjerry.online`)
