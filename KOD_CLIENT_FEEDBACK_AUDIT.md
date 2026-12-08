# KOD Technical Services — Client Feedback & Design Audit

**Audit Date:** 2026-12-08  
**Target Live Site:** `https://kodtechnical.vercel.app`  
**Legacy Reference Site:** `https://kodtechnical.com`  
**Template Reference:** ThemeEarth *Phactorize* (`https://themeearth.com/tf/html/phactorize/`)  
**Audit Scope:** Read-only code, documentation, and live HTTP/HTML/CSS inspection. Zero source files modified.

---

## 1. Inspection Scope & Limitations

> [!WARNING]
> **Chrome DevTools Inspection Limitation:**  
> Live browser inspection in Chrome (desktop & mobile viewports, computed styles, and interactive visual rendering) **could not be completed** because the `chrome_devtools` MCP server failed to connect:
> `Could not find DevToolsActivePort for chrome at C:\Users\LOYAL\AppData\Local\Google\Chrome\User Data\DevToolsActivePort (ENOENT)`.  
>  
> Rather than guessing rendered pixel measurements or client-side visual states, this audit is grounded strictly in:
> 1. Full source-code and configuration inspection of the workspace (`src/`, `tailwind.config.ts`, `DESIGN_SYSTEM.md`, `CHAPTER_14–16` reports, `CHANGELOG.md`, `.env.local`, `.env.example`).
> 2. Live HTTP/HTML/CSS inspection of `https://kodtechnical.vercel.app` (HTTP 200), `https://kodtechnical.com` (HTTP 200), and the original ThemeEarth *Phactorize* demo `https://themeearth.com/tf/html/phactorize/` (HTTP 200) including its `css/main.css`.

---

## 2. Three-Way Comparison Matrix

| Dimension | `kodtechnical.vercel.app` (Current) | `kodtechnical.com` (Legacy Live) | ThemeEarth *Phactorize* (Reference) |
| :--- | :--- | :--- | :--- |
| **Stack / Theme** | Next.js 15 + Tailwind CSS (Light-mode-first rewrite) | WordPress + Blocksy Charity starter template | Bootstrap HTML5 Industrial template |
| **Display / Heading Font** | `Inter` (`font-display` → `--font-inter`) | `Syne` (400) + `Yeseva One` / `Roboto Slab` | `Poppins` (400, 500, 600, 700; headings 600–800) |
| **Body Font** | `Inter` (`--font-inter`) | `Lato` (400, 500, 600, 700) | `Rubik` (400, 500, 700; `16px`, `line-height: 26px`) |
| **Technical / Mono Font** | `JetBrains Mono` (`--font-jetbrains`) | `monospace` (default) | None (uses `Poppins` / `Rubik` + FontAwesome icons) |
| **Footer Background** | White (`bg-white`) + `#FAFAFA` bars | Light Blocksy default | Deep Navy (`#0f1934` with dark overlay `rgba(15,25,52,0.94)`) + `#fc5508` accent bar |
| **Footer Structure** | Emergency callout bar + 4 columns (Brand, 4 Services, Contact, Legal) + Bottom bar repeating the exact 3 Legal links | Uncleaned Blocksy Charity widgets (About, Social icons, broken demo links to `creativethemes.com`) | 4-column top (`col-md-4` Brand/Social, `col-md-3` Our Solutions, `col-md-2` Useful Links, `col-md-3` Contact Form) + 3-column Contact Info row (Address, Email, Phone) + Bottom Copyright bar |
| **Heading Scale & Weight** | Hero `h1`: `4rem` (64px) `font-extrabold` (800); Inner `h1`: `3.5rem` (56px) `font-extrabold` (800); Legal `h1`: `3rem` (48px) | Blocksy default `clamp(...)` | Hero `h1`: `52px` (`800`); Section `h1`: `34px–36px` (`700–800`); `h2`: `20px–24px` (`600–800`); `h3`: `15px–16px` (`600`) |
| **Body Copy Size** | `14px–18px` (`text-sm`, `text-base`, `text-lg`), many metadata/contact items at `11px–12px` (`text-xs`, `text-[11px]`) | `Lato` 16px | `Rubik` `16px`, `line-height: 26px`, weight `400` |

---

## 3. Detailed Findings

### A. Footer Design & Structure

#### Finding F-01: Footer Visual Contrast & Background Tone Diverges from Industrial Reference
- **Location / Component:** `src/components/layout/footer.tsx` (lines 12–183)
- **Current Implementation:** The entire footer uses a bright white background (`bg-white text-[#1E293B]`) with `#FAFAFA` top/bottom bands and faint `#EFF3F7` borders.
- **Expected Implementation:** In ThemeEarth *Phactorize* (`footer.footer` in `css/main.css`), the footer is a dark industrial anchor (`#0f1934` / deep slate-navy) with high-contrast white/muted-slate typography and warm accent underlines/markers, visually grounding the bottom of every page.
- **Recommended Correction:** Transition the footer canvas to a dark slate/navy surface (`#0F172A` / `#1E293B`) with crisp light typography (`#F8FAFC` / `#CBD5E1`) and `#C5A059` champagne gold accents/dividers to create clear visual closure and match *Phactorize*'s industrial authority.
- **Priority:** **High**

#### Finding F-02: Duplicate Legal Links Between Column 4 and Bottom Legal Bar
- **Location / Component:** `src/components/layout/footer.tsx` (lines 134–157 & 162–182)
- **Current Implementation:** Column 4 ("Legal") contains only 3 links: *Privacy Policy*, *Terms of Service*, and *Procurement & RFQ Desk*. Immediately below it, the Bottom Legal Bar (lines 169–179) repeats the exact same 3 links (*Privacy Policy*, *Terms of Service*, *Procurement & RFQ Desk*). Meanwhile, there is no Quick Links / Company Navigation column (`Home`, `About`, `Services`, `Projects`, `Contact`) in the footer.
- **Expected Implementation:** In *Phactorize*, the 4-column footer separates: (1) Company Profile & Socials, (2) Our Solutions / Services, (3) Useful Links (About, Projects, Services, Contact, etc.), and (4) Contact / Quick Enquiry, while the bottom bar is reserved strictly for copyright and legal links.
- **Recommended Correction:** Replace Column 4 ("Legal") with a **Quick Links / Company** navigation column (`Home`, `About Us`, `Engineering Services`, `Field Projects`, `Contact & RFQ`), and keep *Privacy Policy* and *Terms of Service* exclusively in the Bottom Legal Bar.
- **Priority:** **High**

#### Finding F-03: Broken / Low-Contrast Hover State & Small Contact Text in Footer
- **Location / Component:** `src/components/layout/footer.tsx` (lines 95, 113–130)
- **Current Implementation:**
  - Line 95: `"View All 11 Capabilities"` uses `hover:text-[#F4E7BD]` (champagne cream) on a `bg-white` background, making the link nearly invisible on hover.
  - Lines 113–129: Contact address, phone, and email are rendered in `text-xs` (12px) and operating hours in `text-[11px]` (11px), which is undersized compared to *Phactorize*'s `14px`–`16px` footer contact block.
- **Expected Implementation:** High-contrast hover states (`#B28D46` on light or `#F4E7BD` on dark) and readable `14px` (`text-sm`) contact details.
- **Recommended Correction:** Fix the hover color contrast (`hover:text-[#B28D46]` on light, or keep `#F4E7BD` if footer moves to dark `#0F172A`) and increase footer contact/list text from `text-xs`/`text-[11px]` to `text-sm` (`14px`).
- **Priority:** **Medium**

#### Finding F-04: Orphaned `gold-hairline` Class in Footer
- **Location / Component:** `src/components/layout/footer.tsx` (line 14), also used in `about/page.tsx`, `services/page.tsx`, `contact/page.tsx`, `privacy/page.tsx`, `terms/page.tsx`
- **Current Implementation:** `<div className="gold-hairline opacity-70" aria-hidden="true" />` is rendered, but `.gold-hairline` is no longer defined in `src/app/globals.css` after the light-mode rewrite. The divider renders as 0px height (invisible).
- **Expected Implementation:** A 1px metallic gold gradient rule separating the footer (and page headers) from adjacent sections.
- **Recommended Correction:** Restore `.gold-hairline` in `src/app/globals.css` or replace with an explicit Tailwind gradient border utility.
- **Priority:** **Medium**

---

### B. Font Family

#### Finding T-01: Display Font (`Syne` / `Poppins`) Dropped — Headings and Body Share `Inter`
- **Location / Component:** `src/app/layout.tsx` (lines 2, 9–21, 111) and `tailwind.config.ts` (lines 51–55)
- **Current Implementation:** `layout.tsx` only imports `Inter` and `JetBrains_Mono`. In `tailwind.config.ts`, both `fontFamily.display` and `fontFamily.body` point to `["var(--font-inter)", "sans-serif"]`. As a result, every `font-display` heading renders in `Inter`, producing zero typographic contrast between headings and body text.
- **Expected Implementation:**
  - `DESIGN_SYSTEM.md` & `PROJECT_CONTEXT.md` specify `Syne` for display/headings + `Inter` for body + `JetBrains Mono` for technical readouts.
  - `kodtechnical.com` loads `Syne` + `Lato`.
  - ThemeEarth *Phactorize* pairs `Poppins` (headings) with `Rubik` (body).
- **Recommended Correction:** Confirm client preference between the approved `Syne` + `Inter` pairing (aligned with `DESIGN_SYSTEM.md` and `kodtechnical.com`) or *Phactorize*'s `Poppins` + `Rubik` pairing, then load the chosen display font via `next/font/google` in `src/app/layout.tsx` and bind it to `--font-display` in `tailwind.config.ts`.
- **Priority:** **Critical**

#### Finding T-02: Overuse of `JetBrains Mono` for General UI & Body-Adjacent Copy
- **Location / Component:** `src/app/page.tsx`, `src/components/layout/footer.tsx`, `src/app/contact/page.tsx`, `src/app/projects/page.tsx`
- **Current Implementation:** `font-mono` (`JetBrains Mono`) is applied not only to technical codes/tolerances, but also to footer headings (`Rotating Machinery`, `Contact`, `Legal`), footer contact phone/email/copyright, button labels, and checklist items (`contact/page.tsx` line 301).
- **Expected Implementation:** In *Phactorize*, headings use a clean geometric sans-serif (`Poppins`) and body/contact text uses `Rubik`; in `DESIGN_SYSTEM.md`, `JetBrains Mono` is reserved strictly for technical kickers, serials, and metric readouts.
- **Recommended Correction:** Restrict `font-mono` to short technical kickers, tolerance readouts, and reference IDs; use the display font for section/footer headings and the body font for contact details, buttons, and checklists.
- **Priority:** **Medium**

---

### C. Font Size & Font Weight

#### Finding T-03: Oversized `font-extrabold` (800) Headings & Tight Tracking Across All Pages
- **Location / Component:** `src/app/page.tsx` (line 69), `src/app/about/page.tsx` (line 71), `src/app/services/page.tsx` (line 84), `src/app/projects/page.tsx` (line 109), `src/app/contact/page.tsx` (line 75), `src/app/globals.css` (lines 151–160)
- **Current Implementation:**
  - Homepage Hero `h1` is `lg:text-[4rem]` (`64px`) with `font-extrabold` (`800`) and `tracking-tight`.
  - Inner page `h1`s are `lg:text-[3.5rem]` (`56px`) with `font-extrabold` (`800`), while `h2`s and `h3`s across cards also use `font-extrabold` (`800`), even though `globals.css` sets `h1–h4` default `font-weight: 700`.
  - Header brand lockup (`header.tsx` line 54) and Footer brand lockup (`footer.tsx` line 61) also use `font-extrabold` (`800`).
- **Expected Implementation:**
  - *Phactorize* uses `52px` (`800`) for the hero display `h1`, `34px–36px` (`700–800`) for inner/section `h1`s, `20px–24px` (`600–700`) for `h2`s, and `15px–16px` (`600`) for card `h3`s.
  - `DESIGN_SYSTEM.md` specifies `800` *only* for Hero Display 1 (`64px`), `700` for Page `h1` (`48px`) and Section `h2` (`36px`), and `600` for Card `h3` (`22px`).
- **Recommended Correction:** Establish a clear weight hierarchy: `700`–`800` for Hero `h1` (`48px–56px`), `700` for inner page `h1` (`36px–44px`) and section `h2` (`28px–36px`), and `600` for card `h3` (`18px–22px`). Remove blanket `font-extrabold` from card titles and subheadings.
- **Priority:** **High**

#### Finding T-04: Undersized Micro-Text (`9px–12px`) in Header, Cards, and Footer
- **Location / Component:** `src/components/layout/header.tsx` (line 57), `src/components/layout/footer.tsx` (lines 68, 113–129, 163), `src/app/page.tsx` (lines 115, 320), `src/app/projects/page.tsx` (lines 152, 155)
- **Current Implementation:** Extensive use of `text-[9px]`, `text-[10px]`, `text-[11px]`, and `text-xs` (`12px`) for readable UI text such as the header subtitle (`text-[9px] sm:text-[10px]`), footer address/phone/email (`text-xs`), operating hours (`text-[11px]`), and photo tags (`text-[9px]` / `text-[10px]`).
- **Expected Implementation:** *Phactorize* uses `16px` body text and `14px` minimum for secondary/footer metadata.
- **Recommended Correction:** Raise readable body/contact/list text to a minimum of `14px` (`text-sm`) and restrict `12px` (`text-xs`) strictly to uppercase kickers/badges; eliminate `9px` and `10px` text sizes.
- **Priority:** **Medium**

---

### D. Spacing, Page Consistency & Responsive Behaviour

#### Finding L-01: Broken Light-Mode Contrast in `SectionHeading` Component
- **Location / Component:** `src/components/ui/section-heading.tsx` (lines 40–50)
- **Current Implementation:** `SectionHeading` hardcodes `text-industrial-white` (`#FAFAFA`) on `<h2>` and `text-industrial-platinum` (`#CBD5E1`) on the subtitle `<p>`, which are dark-mode colors left over from before the light-mode rewrite.
- **Expected Implementation:** Dark slate text (`#1E293B` / `#64748B`) when rendered on light `#FAFAFA` backgrounds (or theme-aware props).
- **Recommended Correction:** Update `SectionHeading` to use `text-[#1E293B]` and `text-[#64748B]` (with an optional `variant="dark" | "light"` prop) so it is safe to use across all pages.
- **Priority:** **High**

#### Finding L-02: Dead `hud-bracket-*` Classes on Contact Form & Missing Utility Parity
- **Location / Component:** `src/components/contact/contact-enquiry-form.tsx` (lines 270–273)
- **Current Implementation:** Renders `<span className="hud-bracket-tl" />` etc., which are not defined in `src/app/globals.css`.
- **Expected Implementation:** Clean border framing without dead DOM spans, or defined CSS corner brackets if desired.
- **Recommended Correction:** Remove the unused `hud-bracket-*` spans or define their CSS in `globals.css`.
- **Priority:** **Low**

#### Finding L-03: Inconsistent Inner-Page Hero Padding & Missing ThemeEarth *Phactorize* Structural Cues
- **Location / Component:** `src/app/page.tsx` vs `about/page.tsx`, `services/page.tsx`, `projects/page.tsx`, `contact/page.tsx`, `privacy/page.tsx`, `terms/page.tsx`
- **Current Implementation:**
  - `page.tsx` hero uses `min-h-[calc(100vh-5rem)]` (which can push content below the fold on short laptop viewports like `1366x768`) and `py-16 sm:py-20 lg:py-28`.
  - Inner pages (`about`, `services`, `projects`, `contact`) use `py-16 sm:py-24` for headers and `py-20 sm:py-28` for body sections, whereas `privacy` and `terms` use `py-20 sm:py-28` with no header band.
  - Unlike *Phactorize*, which features structured dark/light section alternation and a full-width dark footer with a 3-column contact strip, the current light-mode rewrite has all sections on `#FAFAFA` / `#FFFFFF` with minimal tonal contrast between sections.
- **Expected Implementation:** Consistent section spacing (`py-14 sm:py-20` on inner headers, `py-16 sm:py-24` on sections), balanced above-the-fold hero height, and subtle alternating light/slate-tinted/dark sections for visual rhythm.
- **Recommended Correction:** Standardize section vertical rhythm across all pages, cap hero min-height appropriately for laptop screens, and introduce subtle surface alternation (e.g., `#FAFAFA` / `#F5F7FA` / `#0F172A` CTA & Footer) matching *Phactorize*'s section cadence.
- **Priority:** **Medium**

#### Finding L-04: Responsive Behaviour Verification Pending Live Chrome Inspection
- **Location / Component:** Global layout, navigation drawer (`header.tsx`), grids (`page.tsx`, `footer.tsx`, `contact/page.tsx`)
- **Current Implementation:** Code-level Tailwind breakpoints (`sm:grid-cols-2`, `lg:grid-cols-4`, `md:hidden` mobile menu, `overflow-x-hidden` on `body`) are present. Note that `header.tsx` renders a mobile `"Contact"` button *next to* the hamburger icon (`md:hidden`), which may crowd the `360px`–`375px` header alongside the two-line brand subtitle (`Rotating Equipment • Port Harcourt`).
- **Expected Implementation:** Zero horizontal overflow and uncrowded header/footer stacking at `360px`, `375px`, `768px`, `1024px`, and `1440px`.
- **Recommended Correction:** Once Chrome remote debugging is enabled, run a live viewport pass at `375x812` and `1440x900` to verify header crowding, footer column stacking, and computed font rendering.
- **Priority:** **Medium**

---

## 4. RFQ / Contact Form & Email Delivery Audit

### Current Integration State (`src/components/contact/contact-enquiry-form.tsx`, `src/app/api/rfq/route.ts`, `src/lib/email/sender.ts`)

1. **Form & Security Pipeline (Implemented & Intact):**
   - Client-side validation + server-side schema validation (`src/lib/validation/rfq.ts`), CRLF sanitization, 64 KB payload limit, honeypot, 800 ms bot speed-trap, 60 s duplicate detection, and rate limiting (5 req / 10 min; in-memory fallback unless `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` are set).
2. **Email Provider (`Formspree`):**
   - `src/lib/email/sender.ts` posts JSON (`Content-Type: application/json`, `Accept: application/json`, 10 s timeout) to `process.env.FORMSPREE_ENDPOINT || "https://formspree.io/f/moedwrob"`.
   - Note: `sender.ts` line 84 still has an outdated JSDoc comment referencing `info@kodtechnical.com`, while lines 6 & 39 reference `aetim8273@gmail.com` / `moedwrob`.
3. **Mock Mode Still Active Locally (and Potentially in Production):**
   - `.env.local` line 17 has `RFQ_MOCK_DELIVERY=true`.
   - Per `CHAPTER_14_LIVE_DELIVERY_READINESS_REPORT.md` and `CHAPTER_16_FORMSPREE_ENDPOINT_MIGRATION_REPORT.md`, production on Vercel was kept in `RFQ_MOCK_DELIVERY=true` to avoid unverified emails during development.

### What Remains Necessary to Verify Real Email Delivery

| Step | Action Required | Priority |
| :--- | :--- | :--- |
| **1. Disable Mock Mode in Vercel** | Set `RFQ_MOCK_DELIVERY=false` (or remove the variable) in **Vercel Project Settings → Environment Variables** for Production, then redeploy. | **Critical** |
| **2. Verify `FORMSPREE_ENDPOINT` in Vercel** | Confirm `FORMSPREE_ENDPOINT` in Vercel is set to `https://formspree.io/f/moedwrob` (or the client's final Formspree form ID) and not the old `mnpaljrr` ID. | **Critical** |
| **3. Confirm Formspree Dashboard Recipient & Activation** | In the Formspree dashboard for form `moedwrob`, verify the target inbox (`aetim8273@gmail.com` or `info@kodtechnical.com` as desired by the client) has **confirmed/verified** the Formspree activation email; Formspree drops or holds notifications until the target email is verified. | **Critical** |
| **4. End-to-End Live Test Submission** | Submit one real RFQ via `https://kodtechnical.vercel.app/contact`, confirm the UI shows the green live-delivery banner (`isMock: false`, not the amber mock banner), and verify actual receipt in the target inbox (and spam folder). | **High** |
| **5. Optional Production Hardening** | Provision `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in Vercel so rate limiting and 60s deduplication persist across serverless cold starts. | **Low** |

---

## 5. Recommended Next Steps (Awaiting Client / User Approval)

1. Confirm **Font Family** direction: `Syne` + `Inter` (matching `DESIGN_SYSTEM.md` & `kodtechnical.com`) vs. `Poppins` + `Rubik` (matching ThemeEarth *Phactorize*).
2. Confirm **Footer Style**: Dark industrial footer (`#0F172A` with gold accents, deduplicated Quick Links column + Copyright/Legal bottom bar) vs. refined light footer.
3. Enable Chrome remote debugging (`chrome://inspect/#remote-debugging`) if a live computed-style & mobile screenshot pass is needed before edits.
4. Upon approval, implement the typography, footer, and section-consistency fixes, and coordinate the Vercel `RFQ_MOCK_DELIVERY=false` toggle + live inbox verification.
