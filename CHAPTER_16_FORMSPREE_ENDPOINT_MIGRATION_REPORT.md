# Chapter 16 — Formspree Endpoint Migration Report
# KOD Technical Services

**Date**: 2026-11-19  
**Author**: Antigravity AI — Senior Engineering  
**Status**: ✅ COMPLETE — All quality gates and test suites passed

---

## 1. Migration Summary

| Field | Old Value | New Value |
| :--- | :--- | :--- |
| Formspree Form ID | `mnpaljrr` | `moedwrob` |
| Formspree Endpoint | `https://formspree.io/f/mnpaljrr` | `https://formspree.io/f/moedwrob` |
| Notification Email | `info@kodtechnical.com` (Formspree dashboard) | `aetim8273@gmail.com` (Formspree dashboard) |
| `RFQ_MOCK_DELIVERY` | `true` (unchanged) | `true` (unchanged — no live emails sent) |

---

## 2. Pre-Change Inspection

### 2.1 Architecture Audit

Before making any changes, the full RFQ implementation was inspected:

**`src/lib/email/sender.ts`** — The endpoint is sourced via `getFormspreeEndpoint()`:
```typescript
function getFormspreeEndpoint(): string {
  return (
    process.env.FORMSPREE_ENDPOINT || "https://formspree.io/f/[endpoint]"
  );
}
```
- `FORMSPREE_ENDPOINT` environment variable takes **precedence** over the hardcoded default.
- The hardcoded default is a **fallback only** — if `.env.local` or Vercel environment variables provide `FORMSPREE_ENDPOINT`, the default is never used.
- The URL guard `startsWith("https://formspree.io/f/")` protects against misconfiguration for both old and new endpoints.

**`src/app/api/rfq/route.ts`** — No endpoint references. Calls `sendRfqEmail()` from `sender.ts`. Security controls (honeypot, speed-trap, rate limiting, duplicate prevention) are entirely in this file and are **unchanged**.

**`.env.local`** — Contained `FORMSPREE_ENDPOINT=https://formspree.io/f/mnpaljrr`. This is the **active** value used by the development server and overrides the hardcoded default.

**`.env.example`** — Template file: contained the same old endpoint as the documented default.

**`CLIENT_HANDOVER.md`** — Live-document references to the form endpoint and form ID.

### 2.2 Old Endpoint Reference Map (Pre-Migration)

| File | Type | Occurrences | Action |
| :--- | :--- | :--- | :--- |
| `src/lib/email/sender.ts` | Code (comment + fallback default) | 3 | ✅ Updated |
| `.env.local` | Active local env variable | 1 | ✅ Updated |
| `.env.example` | Template / documentation | 2 | ✅ Updated |
| `CLIENT_HANDOVER.md` | Live client documentation | 3 | ✅ Updated |
| `scripts/test-chapter-14-readiness.mjs` | Test assertion (hardcoded expected value) | 2 | ✅ Updated |
| `CHANGELOG.md` | Historical record (Chapters 13/14) | 3 | ⚠ Intentionally left (historical) |
| `CHAPTER_13_FORMSPREE_AUDIT.md` | Historical audit document | Multiple | ⚠ Intentionally left (historical) |
| `CHAPTER_14_LIVE_DELIVERY_READINESS_REPORT.md` | Historical audit document | Multiple | ⚠ Intentionally left (historical) |
| `TESTING.md` | Historical test log entries | Multiple | ⚠ Intentionally left (historical) |

> **Policy**: Historical chapter reports, historical changelog entries, and historical test log rows documenting what was deployed in Chapters 13 and 14 have been left unchanged. They accurately reflect what was live at those times. Only live-configuration files, active code, and forward-facing documentation have been updated.

---

## 3. Changes Made

### 3.1 `src/lib/email/sender.ts`

Three locations updated:

**Comment block (line 9):**
```diff
- * - POST to https://formspree.io/f/mnpaljrr (or FORMSPREE_ENDPOINT env var)
+ * - POST to https://formspree.io/f/moedwrob (or FORMSPREE_ENDPOINT env var)
```

**Comment block (line 6):**
```diff
- * (info@kodtechnical.com) set via the Formspree dashboard.
+ * (aetim8273@gmail.com) set via the Formspree dashboard.
```

**JSDoc comment (line 39):**
```diff
- * Default: https://formspree.io/f/mnpaljrr
+ * Default: https://formspree.io/f/moedwrob
```

**Hardcoded fallback (line 43):**
```diff
- process.env.FORMSPREE_ENDPOINT || "https://formspree.io/f/mnpaljrr"
+ process.env.FORMSPREE_ENDPOINT || "https://formspree.io/f/moedwrob"
```

### 3.2 `.env.local`

```diff
- FORMSPREE_ENDPOINT=https://formspree.io/f/mnpaljrr
+ FORMSPREE_ENDPOINT=https://formspree.io/f/moedwrob
```

`RFQ_MOCK_DELIVERY=true` **unchanged** — mock safety preserved.

### 3.3 `.env.example`

```diff
- # Server-Side RFQ & Email Delivery Configuration (Chapter 13)
- # Provider: Formspree (https://formspree.io)
- # Endpoint: https://formspree.io/f/mnpaljrr
- # The notification recipient (info@kodtechnical.com) is configured via the
- FORMSPREE_ENDPOINT=https://formspree.io/f/mnpaljrr
+ # Server-Side RFQ & Email Delivery Configuration (Chapter 13 / Chapter 16)
+ # Provider: Formspree (https://formspree.io)
+ # Endpoint: https://formspree.io/f/moedwrob
+ # Notification recipient: aetim8273@gmail.com (configured via Formspree dashboard)
+ # The notification recipient (aetim8273@gmail.com) is configured via the
+ FORMSPREE_ENDPOINT=https://formspree.io/f/moedwrob
```

### 3.4 `CLIENT_HANDOVER.md`

Three references updated:

- **Section 5.2** (line 88): Form endpoint and notification inbox updated
- **Section 7** (line 136): Form endpoint updated
- **Item 5** (line 171): Form ID in activation checklist updated from `mnpaljrr` / `info@kodtechnical.com` to `moedwrob` / `aetim8273@gmail.com`

### 3.5 `scripts/test-chapter-14-readiness.mjs`

Test assertion 1.04 updated to expect the new endpoint:

```diff
- senderSource.includes('https://formspree.io/f/mnpaljrr'),
- "1.04 — Formspree endpoint defaults to https://formspree.io/f/mnpaljrr"
+ // Updated Chapter 16: endpoint migrated from mnpaljrr → moedwrob (notification: aetim8273@gmail.com)
+ senderSource.includes('https://formspree.io/f/moedwrob'),
+ "1.04 — Formspree endpoint defaults to https://formspree.io/f/moedwrob"
```

---

## 4. Preservation Verification — Unchanged Security Controls

| Control | Location | Status |
| :--- | :--- | :--- |
| Mock delivery gate (`RFQ_MOCK_DELIVERY === "true"`) | `sender.ts` line 88–100 | ✅ Unchanged |
| URL guard (`startsWith("https://formspree.io/f/")`) | `sender.ts` line 106 | ✅ Unchanged — passes `moedwrob` |
| `Content-Type: application/json` header | `sender.ts` line 124 | ✅ Unchanged |
| `Accept: application/json` header | `sender.ts` line 126 | ✅ Unchanged |
| 10-second `AbortSignal.timeout(10000)` | `sender.ts` line 129 | ✅ Unchanged |
| Formspree error code mapping (429, 422, etc.) | `sender.ts` line 162–188 | ✅ Unchanged |
| Client IP rate limiting (5 req / 10 min) | `route.ts` line ~95 | ✅ Unchanged |
| Honeypot bot trap | `route.ts` validation | ✅ Unchanged |
| Bot speed-trap timing (`<800ms`) | `route.ts` validation | ✅ Unchanged |
| 60-second duplicate submission prevention | `route.ts` / `sender.ts` | ✅ Unchanged |
| Input sanitization and server-side validation | `src/lib/validation/rfq.ts` | ✅ Unchanged |
| Payload size limit (64 KB) | `route.ts` | ✅ Unchanged |
| Zero stack trace / internal detail leakage | `route.ts` error responses | ✅ Unchanged |
| Zero Formspree URL exposure in API responses | `route.ts` | ✅ Unchanged |

---

## 5. Quality Gate Results

| Gate | Command | Result |
| :--- | :--- | :--- |
| TypeScript | `npm run type-check` | ✅ Exit 0 — Zero errors |
| ESLint | `npm run lint` | ✅ Exit 0 — Zero warnings or errors |
| Production Build | `npm run build` | ✅ Exit 0 — 24/24 static pages generated |

---

## 6. Test Suite Results

### 6.1 Chapter 8 RFQ HTTP Endpoint Tests (`test-rfq-api.mjs`)

```
HTTP TESTS: 23 | PASSED: 23 | FAILED: 0
```

Verified: content-type enforcement, malformed JSON rejection, field validation, honeypot rejection, speed-trap rejection, valid submission, rate limiting, duplicate prevention, `isMock: true` in mock mode.

### 6.2 Chapter 13 Formspree Integration Tests (`test-ch13-formspree.mjs`)

```
RESULTS: 52 tests | PASSED: 52 | FAILED: 0
```

Verified: full security regression suite, Formspree response scenario audit (via code inspection), security leak prevention.

### 6.3 Chapter 14 Activation Readiness Tests (`test-chapter-14-readiness.mjs`)

```
FINAL RESULTS: 35 assertions | PASSED: 35 | FAILED: 0
```

Verified (after updating test 1.04 to expect new endpoint):
- Zero Resend dependencies
- New endpoint defaults to `https://formspree.io/f/moedwrob`
- `FORMSPREE_ENDPOINT` env var override active
- URL prefix guard passes new endpoint
- Mock mode active (`isMock: true`)
- Zero stack trace / endpoint leakage in responses

**Total tests run across all suites: 110 | PASSED: 110 | FAILED: 0**

---

## 7. Endpoint Override Precedence (Confirmed)

The endpoint resolution order in `sender.ts`:

```
1. process.env.FORMSPREE_ENDPOINT  ← HIGHEST PRIORITY (Vercel / .env.local)
2. "https://formspree.io/f/moedwrob"  ← Hardcoded fallback (last resort only)
```

Since `.env.local` sets `FORMSPREE_ENDPOINT=https://formspree.io/f/moedwrob`, the environment variable path is active for local development. When deployed to Vercel, the `FORMSPREE_ENDPOINT` Vercel environment variable must be updated to `https://formspree.io/f/moedwrob` to activate live delivery on the new form.

---

## 8. Outstanding Items — Vercel Production Action Required

> [!IMPORTANT]
> The following actions are required in Vercel to activate live email delivery on the new form. These are **not** code changes — they are infrastructure configuration actions.

### Step 1: Update Vercel Environment Variable

In the Vercel Project Settings → Environment Variables:

```
FORMSPREE_ENDPOINT = https://formspree.io/f/moedwrob
```

Replace the existing `FORMSPREE_ENDPOINT` value (old: `https://formspree.io/f/mnpaljrr`).

### Step 2: Activate Live Delivery

```
RFQ_MOCK_DELIVERY = false
```

(Or remove the variable entirely — absence of the variable defaults to live mode.)

### Step 3: Redeploy on Vercel

Trigger a Vercel redeploy after updating the environment variables. The new form will be active after redeploy.

### Step 4: Verify Inbox Receipt

Submit a test RFQ through the live website and confirm receipt at `aetim8273@gmail.com`.

### Step 5: Verify Formspree Dashboard

Log into `https://formspree.io` and confirm that form `moedwrob` is configured to forward notifications to `aetim8273@gmail.com`.

---

## 9. Files Changed

| File | Change |
| :--- | :--- |
| `src/lib/email/sender.ts` | Updated 2 comments and 1 hardcoded fallback URL |
| `.env.local` | Updated `FORMSPREE_ENDPOINT` value |
| `.env.example` | Updated comment and `FORMSPREE_ENDPOINT` value |
| `CLIENT_HANDOVER.md` | Updated 3 live-document references |
| `scripts/test-chapter-14-readiness.mjs` | Updated test 1.04 expected endpoint assertion |

| File | Intentionally Unchanged |
| :--- | :--- |
| `src/app/api/rfq/route.ts` | No endpoint references — untouched |
| `src/lib/validation/rfq.ts` | No endpoint references — untouched |
| `src/lib/security/rate-limit.ts` | No endpoint references — untouched |
| `CHANGELOG.md` | Historical records — accurate for their chapter |
| `CHAPTER_13_FORMSPREE_AUDIT.md` | Historical audit — accurate for Chapter 13 |
| `CHAPTER_14_LIVE_DELIVERY_READINESS_REPORT.md` | Historical audit — accurate for Chapter 14 |
| `TESTING.md` (existing rows) | Historical test log — accurate for prior chapters |

---

*Report generated: 2026-11-19 | Chapter 16 — KOD Technical Services Website Rebuild*
