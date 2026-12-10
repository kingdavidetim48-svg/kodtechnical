# KOD Technical Services — Visual QA Report

**Date:** 2026-12-10  
**Target:** Local Production Build (`http://localhost:3099` via `next start -p 3099`)  
**Browser Automation Method:** Headless Google Chrome via Chrome DevTools Protocol (CDP) (`scripts/qa-capture.mjs`)  
**Viewports Tested:** Desktop (`1440×900`, `1920×1080`) and Mobile (`375×812`, `390×844`)  
**Routes Inspected:** `/`, `/about`, `/services`, `/projects`, `/contact`

---

## 1. Summary of Visual & DOM Audit

| Metric | Result |
| :--- | :--- |
| **Viewports & Pages Captured** | 20 full-page captures (5 routes × 4 viewports) + mobile drawer open state (`mobile-375-menu-open.png`) |
| **Horizontal Overflow (`scrollWidth > innerWidth`)** | **0 / 20** (All pages fit `1440px`, `1920px`, `375px`, and `390px` cleanly) |
| **Console Errors** | **0** |
| **Uncaught JS Exceptions** | **0** |
| **Failed Network Requests** | **0** |
| **Empty `#` Links / Unlabeled Buttons** | **0** |
| **Typography (`h1` / `h2` / `body`)** | `Poppins` (`56px` H1 desktop / `30px` H1 mobile) and `Rubik` (`16px` body) confirmed loaded and computed on all 5 routes |

---

## 2. Page-by-Page Observations

### 2.1 Header & Navigation
- **Desktop (`1440px`, `1920px`):** `81px` sticky header renders cleanly with the KOD Technical logo lockup on the left, 5 navigation links (`Home`, `About`, `Services`, `Projects`, `Contact`), active route gold highlight, and the gold `Contact Us` CTA button on the right.
- **Mobile (`375px`, `390px`):** `65px` header keeps the brand lockup and hamburger toggle button without wrapping or crowding. Clicking the menu toggle opens the full mobile navigation drawer with all 5 links and the full-width `Contact Us` CTA ([mobile-375-menu-open.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/mobile-375-menu-open.png)).

### 2.2 Homepage (`/`)
- **Screenshots:** [home-desktop-1440.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/home-desktop-1440.png), [home-desktop-1920.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/home-desktop-1920.png), [home-mobile-375.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/home-mobile-375.png), [home-mobile-390.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/home-mobile-390.png)
- **Observations:**
  - Hero headline renders in `Poppins` (`56px` desktop, `30px` mobile) with gold accent (`Rotating Machinery`) and clear dual CTAs (`Request Technical Quotation`, `Explore Our Services`).
  - 4-item metric bar (`11`, `In-House`, `Laser`, `Port Harcourt`) wraps into a clean 2×2 grid on `375px`/`390px` mobile.
  - About Company C.O.R.E cards (`Integrity`, `Commitment`, `Excellence`), 6-card Core Engineering Disciplines grid, On-Site Field Photography strip, Trusted by Industry Operators logo row (5 client logos), and Bottom CTA banner all align cleanly with balanced whitespace.
  - `12/12` images loaded with `0` broken images across all 4 viewports.

### 2.3 About (`/about`)
- **Screenshots:** [about-desktop-1440.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/about-desktop-1440.png), [about-desktop-1920.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/about-desktop-1920.png), [about-mobile-375.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/about-mobile-375.png), [about-mobile-390.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/about-mobile-390.png)
- **Observations:**
  - Mission & Vision cards, C.O.R.E Values 3-column grid, Root-Cause Resolution engineering philosophy + Service Scope sidebar, and Port Harcourt Machine Shop & Operations Center (with 4 field photos and consultation card) render cleanly with consistent `Poppins` headings and `Rubik` body copy.
  - `6/6` images loaded with `0` broken images across all 4 viewports.

### 2.4 Services (`/services`)
- **Screenshots:** [services-desktop-1440.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/services-desktop-1440.png), [services-desktop-1920.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/services-desktop-1920.png), [services-mobile-375.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/services-mobile-375.png), [services-mobile-390.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/services-mobile-390.png)
- **Observations:**
  - All 11 service cards (`// 01` through `// 11`) render in a 3-column grid on desktop (`1440px`/`1920px`) and single column on mobile (`375px`/`390px`) with category badges, capability tags, and `VIEW TECHNICAL SCOPE ->` links.
  - Bottom technical inquiry banner renders cleanly above the footer.

### 2.5 Projects (`/projects`)
- **Screenshots:** [projects-desktop-1440.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/projects-desktop-1440.png), [projects-desktop-1920.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/projects-desktop-1920.png), [projects-mobile-375.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/projects-mobile-375.png), [projects-mobile-390.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/projects-mobile-390.png)
- **Observations:**
  - 12-photo Equipment & Site Operations Record renders in a 4×3 grid on desktop and 1-column stack on mobile.
  - **Minor observation:** During the `1440px` capture immediately after programmatic scroll-back, 2 lazy-loaded images (`Gas Scrubber Skid Installation`, `Multiplex Plunger Pump`) were still decoding at screenshot time, whereas all `14/14` images completed cleanly on `1920px`, `375px`, and `390px`.
  - **Minor visual note:** On brighter field photos (e.g., *Compressor Housing Detail*, *Process Piping Manifold*), the white caption text over the bottom gradient scrim has moderate contrast compared to darker photos, though still legible.

### 2.6 Contact & RFQ Form (`/contact`)
- **Screenshots:** [contact-desktop-1440.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/contact-desktop-1440.png), [contact-desktop-1920.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/contact-desktop-1920.png), [contact-mobile-375.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/contact-mobile-375.png), [contact-mobile-390.png](file:///c:/Users/LOYAL/Desktop/WEB/warriman/test-screenshots/final-qa/contact-mobile-390.png)
- **Observations:**
  - Direct Operational Coordinates (Primary line, Alternate line, Email, WhatsApp Dispatch) and the Request for Quotation (RFQ) form render in a balanced 2-column split on desktop and stack cleanly on mobile.
  - All form inputs, selects, textarea (with `0 / 3500 chars` counter), Preferred Response Channel toggle (`EMAIL`, `PHONE`, `WHATSAPP`), and gold `Submit Request for Quotation` button are crisp and well-spaced.
  - **Minor accessibility note:** The 3 `preferredContactMethod` radio inputs are wrapped in `<label>` elements without explicit `id`/`for` attributes (valid HTML, though explicit `id`/`for` improves assistive-tech consistency).

### 2.7 Dark Industrial Footer (`#0F1934`)
- **Desktop (`517px` height):** `#142042` emergency hotline banner with green status dot and `#C5A059` button sits cleanly above the 4-column `#0F1934` footer (`KOD TECHNICAL`, `OUR SOLUTIONS`, `QUICK LINKS`, `CONTACT US`) and `#0A1124` bottom legal bar (`Privacy Policy`, `Terms of Service`).
- **Mobile (`1462px` height at `375px`):** Stacks cleanly into a single column with `14px` (`text-sm`) readable links and zero overflow.
