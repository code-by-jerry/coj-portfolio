# SEO & Content Requirements Checklist

This file tracks what is already configured for **Code By Jerry** (freelance full-stack developer) and what assets/context are still pending.

---

## 1. Already Completed

### Baseline Positioning & Technical SEO
- [x] **Positioning:** Updated from `"Full-Stack Product Engineer"` / `"Studio"` to **Freelance Full-Stack Developer** (`content/site.ts`, `app/layout.tsx`, `app/opengraph-image.tsx`).
- [x] **Target Cities & Region:** **Bangalore, Chennai, Coimbatore, Tiruppur, and Tamil Nadu** added across page metadata, hero/contact copy, and JSON-LD `areaServed`.
- [x] **Target Niches:** E-commerce & Shopify stores, fashion brand websites, business websites & branding, business operations software, and mobile apps for business added to metadata, copy, and JSON-LD `knowsAbout` / `Service`.
- [x] **Schema (`app/layout.tsx`):** `Person` + `Service` `@graph` (avoids agency/company framing).
- [x] **Technical SEO Files:** `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx`, `app/icon.svg`, and canonical URLs.

### Homepage Funnel, SEO Blog & ImageKit
- [x] **Homepage SEO & Conversion Flow (`app/page.tsx`):** Reorganized into `01 Hero` (keyword-rich `<h1>` + dual CTAs) → `02 Selected works` → `03 Services` (with direct service pre-selection into `#contact`) → `04 Engineering & Stack` → `05 Approach` → `06 Notes & Guides` → `07 Contact`.
- [x] **Dynamic SEO Blog & Admin CMS:** `/blog`, `/blog/[slug]` (OpenGraph, Twitter, `BlogPosting` JSON-LD), `/admin/*` with Firebase Auth + Firestore CRUD + ImageKit 16:9 cover image uploads.

### Dedicated SEO Landing Pages & Case Study Templates
- [x] `/ecommerce-fashion-websites` — E-commerce, Shopify & fashion/apparel brand websites (`Service` + `FAQPage` + `BreadcrumbList` JSON-LD, backed by Tilde, Mikazo Watches, Weblanks, onlybambuu, Fitobee, Sri Shanmuga Silks + image placeholder hint).
- [x] `/business-operations-mobile-apps` — Business operations software & Android / React Native mobile apps (open for client projects, backed by Aaran Billing, JippyMart, Area24One, Atha Constructions + 2 image placeholder hints for Android app & ops dashboard).
- [x] `/business-websites-branding` — Business websites & brand-led digital presence (backed by Atha Constructions, Nesthetix Designs, Area24Realty, Lotus International, Wepix Sourcing + 2 image placeholder hints for branding & website mockups).
- [x] **Case Studies Template (`/case-studies` & `/case-studies/[slug]`):** Static template routes created for `tilde`, `mikazo-watches`, `atha-constructions`, `weblanks`, and `aaran-billing` with Problem, Built, Outcome, Quote, and secondary screenshot placeholder slots.
- [x] **Footer & Sitemap Discovery:** Added **Capabilities** column in `components/site-footer.tsx` and indexed all new routes in `app/sitemap.ts`.

---

## 2. Information & Assets Still Needed From You

### A. Mobile App & Branding Proof (Replace Placeholders)
- [ ] **1–2 Android / Mobile App Screenshots** (for `/business-operations-mobile-apps` placeholders) + app name, client industry, Play Store link or internal app note.
- [ ] **1–2 Branding / Visual Identity Previews** (for `/business-websites-branding` placeholders) + branding deliverables built alongside the website.

### B. Case Study Context (`/case-studies/[slug]`)
For `tilde`, `mikazo-watches`, `atha-constructions`, `weblanks`, and `aaran-billing`:
- [ ] **Problem / Goal:** What the business needed before launch.
- [ ] **What You Built:** Specific technical features (e.g., Atha plot-size cost estimator, Tilde/Shopify checkout & speed work, Aaran Billing workflows).
- [ ] **Outcome / Metrics:** Real numbers you can share (load time, Lighthouse score, order/enquiry growth).
- [ ] **Client Quote (optional):** Short 1–2 sentence testimonial with client name & role.

### C. Analytics, Search Console & Pre-Launch Checks
- [ ] **Google Search Console verification token** (for `verification.google` in `app/layout.tsx`) + submit `https://codebyjerry.online/sitemap.xml`.
- [ ] **Analytics ID** (GA4 `G-...` or Plausible/Umami, if you want tracking wired in).
- [ ] **Phone number verification:** Confirm whether `+91 70929236243` (11 digits after `+91` in `content/site.ts`) is intentional or has an extra digit.
- [ ] **SplitForms live test:** Submit one test enquiry on the live site and verify it lands in `hello@codebyjerry.online`.
- [ ] **Firestore Rules Deploy:** Run `npx firebase-tools login` and `npx firebase-tools deploy --only firestore:rules` if not yet published to `code-by-jerry`.
