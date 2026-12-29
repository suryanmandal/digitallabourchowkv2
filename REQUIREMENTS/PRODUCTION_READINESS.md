# Digital Labour Chowk (`dlc-website-v2`) — Production Readiness Blueprint & 10/10 Engineering Scorecard

**Audit Date**: 2026-12-11  
**Baseline Git Commit**: `383fc3e` (`origin/main`)  
**Stack**: Next.js `15.2.0` (App Router) · React `19` · TypeScript `5.7` · Tailwind CSS `3.4` · Supabase PostgreSQL & Storage · Vercel Serverless  
**Launch Verdict**: **READY WITH PRE-FLIGHT ACTIONS** (`~6.9 / 10` Overall Engineering Maturity — **Public site & WebP performance are launch-ready; Vercel `ADMIN_SESSION_SECRET` + Supabase `admin_users` & `site_settings` tables must be provisioned for full cloud persistence before heavy `/dlc-hq` ops scale.**)

---

## 1. Domain Scorecard Overview (`/ 10`)

| # | Engineering Pillar | Score | Current Status Summary | Path to `10 / 10` |
| :- | :--- | :---: | :--- | :--- |
| 1 | **System Design & Architecture** | **8.0 / 10** | Clean hybrid Next.js App Router, clear `app/` + `lib/` + `components/` separation, dual-write fallback pattern | Split monolithic UI files (`Home.tsx`, `cost-estimator`), adopt `shared/ui/` + `entities/` (`Refactoring_Blueprint.md`) |
| 2 | **Frontend UI, Fonts & Brand System** | **8.5 / 10** | Full 600-family palette (`#2120EA`), `Poppins` + variable `Roboto`, responsive grids, fixed stacking contexts | Extract universal UI primitives, audit 100% responsive viewports cleanly, replace legacy non-photo illustrations |
| 3 | **APIs & Backend Endpoints** | **7.5 / 10** | Clean REST contracts (`/api/blogs`, `/api/contact`, `/api/dlc-hq/*`), strict Indian phone & input sanitization | Add Zod schema validation, align `DELETE /api/blogs` `id` vs `slug` bug, add `/api/health` |
| 4 | **Database & Object Storage** | **7.0 / 10** | Supabase `blogs`, `inquiries`, and `blog-images` live; JSON PII fallback removed when Supabase succeeds | Create `admin_users` & `site_settings` tables in Supabase, add SQL indexes & RLS policies, retire local `fs` writes |
| 5 | **Auth & User-Based Permissions** | **8.0 / 10** | `/dlc-hq` HMAC cookies, salted `scrypt` PINs, Edge `middleware.ts`, immutable Root Admin, per-user tab ACLs | Add Supabase persistence for `admin_users`, optional 2FA/IP allowlist, and immutable login/action audit logs |
| 6 | **Hosting & Cloud Infra** | **7.0 / 10** | Vercel deployment connected to `origin/main`, `.env.local` pattern established | Enforce `ADMIN_SESSION_SECRET` in Vercel Env, verify preview vs prod Supabase isolation, document disaster recovery |
| 7 | **CI/CD & Version Control** | **5.5 / 10** | Clean nested Git repo, meaningful Conventional Commits, strict `.gitignore` excluding `.env*` & PII | Add `.github/workflows/ci.yml` running `tsc --noEmit`, `npm run lint`, `npm run build`, and Playwright on PRs |
| 8 | **Security & HTTP Hardening** | **7.0 / 10** | Zero hardcoded credentials, SSRF-safe uploads (no SVG), `401`/`403` route guards, `noarchive` header on `/dlc-hq` | Configure security headers in `next.config.mjs` (CSP, HSTS, `X-Frame-Options`, `X-Content-Type-Options`) |
| 9 | **Rate Limiting & Bot Defense** | **6.0 / 10** | Per-IP 10s cooldown & honeypot on `/api/contact`, 5-attempt / 60s PIN lockout on `/api/dlc-hq/auth` | Replace in-memory `Map` with distributed Upstash Redis / Vercel KV + Turnstile CAPTCHA under attack |
| 10 | **Caching, Media & CDN** | **8.0 / 10** | `19.02 MB → 3.83 MB` animated WebP worker trades, `cwebp` thumbnails/bento grids, AVIF/WebP `next.config.mjs` | Add HTTP `Cache-Control` / `stale-while-revalidate` + `revalidateTag` on public `GET /api/blogs` & banners |
| 11 | **Error Tracking & Logging** | **4.0 / 10** | Basic `console.error` / `console.warn` inside API routes only | Add global `app/error.tsx` & `app/global-error.tsx`, integrate Sentry (`@sentry/nextjs`) with PII scrubbing |
| 12 | **Monitoring, Uptime & Alerts** | **3.5 / 10** | No automated uptime pingers, synthetic checks, or runtime alert hooks configured yet | Add `/api/health`, external uptime probes (BetterStack/UptimeRobot), and Slack/WhatsApp/Email alert webhooks |
| 13 | **Automated Testing & QA** | **4.0 / 10** | Manual + verified `tsc --noEmit` & curl API security matrix (`12/12`), zero automated test runner files | Add Vitest unit/API integration tests + Playwright E2E CI suite (`contact`, `cost-estimator`, `/dlc-hq`) |
| 14 | **Scalability & Serverless Fit** | **6.5 / 10** | Stateless HMAC tokens, lazy Supabase clients, non-blocking WebP delivery | Move `data/blogs.json` & `data/event-banner.json` writes strictly to Supabase, add query pagination (`range()`) |
| 15 | **SEO & Crawler Governance** | **7.5 / 10** | `robots.ts` disallows `/dlc-hq/` & `/api/`, `X-Robots-Tag: noindex`, semantic redirects in `next.config.mjs` | Add `app/sitemap.ts`, per-page OpenGraph/JSON-LD structured metadata (`Organization`, `BlogPosting`, `FAQPage`) |
| 16 | **Code Modularity & Tech Debt** | **6.0 / 10** | Typed TypeScript strictness passes `0` errors; clear feature separation for auth modules | Break down `Home.tsx` (`4,071` lines) & `cost-estimator/page.tsx` (`1,502` lines) into `shared/ui` & `features/` |

---

## 2. Detailed Builder Checklists (`Done` vs. `Remaining`)

### 2.1 System Design & System Architecture (`8.0 / 10`)
- [x] Adopted Next.js 15 App Router hybrid Server/Client boundary architecture (`app/layout.tsx`, `middleware.ts`).
- [x] Isolated server-only DB/crypto logic (`lib/supabase.ts`, `lib/admin-store.ts`) away from Edge token verification (`lib/session-token.ts`) and shared permission constants (`lib/admin-permissions.ts`).
- [x] Documented contracts across `REQUIREMENTS/Architecture.md`, `API.md`, `Database.md`, `Design.md`, and `Refactoring_Blueprint.md`.
- [ ] **Split Monoliths**: Refactor `components/Home.tsx` (`4,071` lines), `app/cost-estimator/page.tsx` (`1,502` lines), and `app/business/page.tsx` (`1,142` lines) into modular `features/` and `shared/ui/` slices.
- [ ] **Centralize Domain Copy**: Move static awards, trade catalogs, and city rate matrices into typed `entities/` modules or Supabase tables.

### 2.2 Frontend, UI/UX & Brand System (`8.5 / 10`)
- [x] Enforced official **600-family color tokens** (`Primary 600 #2120EA`, `Primary 700 #1A1ABB`, `Dark 600 #1E1926`, `Light 600 #F1F4F9`, `Muted 600 #78787C`, `Success 600 #00CA98`, `Warning 600 #FFBB3D`, `Danger 600 #FF0008`, `Info 600 #00A2FF`, `Secondary 600 #FF0076`) across `36` files and `tailwind.config.ts`.
- [x] Configured dual-typeface system via `next/font/google` (`Poppins` for headings/KPIs/CTAs, variable `Roboto` for body copy/descriptions/tables/inputs).
- [x] Resolved `/dlc-hq` sidebar vs. sticky navbar stacking overlap (`z-50 isolate` + `lg:z-10 lg:transform-none` + `overflow-x-clip`).
- [x] Fixed `BuilderEnquiryCard` to inspect `res.ok` and display validation errors cleanly instead of silently showing confirmation.
- [ ] **Universal UI Consolidation**: Extract `<PageHero />`, `<FaqAccordion />`, `<ActionCtaBanner />`, and `<MediaCarousel />` into `shared/ui/`.
- [ ] **Real Photography Audit**: Audit remaining older illustrated artwork against `Design.md` Section 4 (authentic real construction sites & tradesmen only).
- [ ] **Accessibility (a11y) Sweep**: Run Lighthouse / axe audit verifying `aria-*` labels, keyboard Escape/Tab focus trapping in lightboxes/modals, and `prefers-reduced-motion` support across GSAP animations.

### 2.3 APIs & Backend Route Handlers (`7.5 / 10`)
- [x] Implemented REST endpoints: `/api/contact`, `/api/blogs`, `/api/event-banner`, `/api/upload`, `/api/dlc-hq/auth`, `/api/dlc-hq/users`, `/api/dlc-hq/pin`.
- [x] Added server-side HTML escaping, Indian 10-digit mobile regex (`^[6-9]\d{9}$`), honeypot trap, and MIME allowlist.
- [x] Protected admin reads/mutations with HTTP `401` / `403` enforcement via `requireAdminPermission()`.
- [ ] **Fix `DELETE /api/blogs` Identifier Mismatch**: Update `app/api/blogs/route.ts` line ~390 where Supabase deletes by `.eq("slug", id)` while local lookup uses `b.id` (align both cleanly to `id` / `slug`).
- [ ] **Schema Validation Layer**: Introduce strict `zod` schemas on every `POST`/`PUT`/`PATCH` request body instead of manual `typeof` guards.
- [ ] **Wire Lead Notification Integration**: Connect `GOOGLE_SHEETS_WEBHOOK_URL` (server-side) or WhatsApp/Email instant alert dispatch inside `POST /api/contact` (`Promise.allSettled` non-blocking so DB save never fails if webhook drops).

### 2.4 Database & Object Storage (`7.0 / 10`)
- [x] Live Supabase PostgreSQL verified for `blogs` and `inquiries`, plus Supabase Storage `blog-images` bucket for cover uploads.
- [x] Eliminated redundant plaintext disk PII duplication (`data/inquiries.json` skipped whenever Supabase insert succeeds; `ipAddress`/`userAgent` stripped).
- [x] Removed `data/inquiries.json` from Git tracking and ignored both `data/inquiries.json` and `data/admin-users.json`.
- [ ] **Run Missing Supabase Migrations (CRITICAL FOR VERCEL)**:
  - Create `admin_users` table (SQL in `lib/admin-store.ts`) so user-based auth persists across Vercel serverless cold starts.
  - Create `site_settings` table for `event-banner` configuration (`app/api/event-banner/route.ts` still writes only to local `data/event-banner.json`, which is read-only on Vercel).
  - Migrate `blogs.json` writes strictly to Supabase `blogs` + add composite SQL indexes (`idx_blogs_status_created`, `idx_inquiries_created_at`).
- [ ] **Row-Level Security (RLS)**: Enable RLS explicitly on all Supabase tables (`blogs` public read on `status = 'published'` only; `inquiries` & `admin_users` deny anon access completely).

### 2.5 Auth & User-Based Permissions (`8.0 / 10`)
- [x] Implemented **User-Based DAC** (per-user `permissions: PermissionKey[]` array — not role-based).
- [x] Enforced **Primary Admin immutability**: `root-admin` cannot be deleted, deactivated, or stripped of permissions (`403`).
- [x] Enforced **Admin-only PIN changes** & **Admin-only access delegation** (`/api/dlc-hq/pin`, `/api/dlc-hq/users`).
- [x] Added Edge `middleware.ts` cookie verification + server-side live DB re-validation on every API call + `5`-attempt PIN lockout (`429`).
- [ ] **Production Secret Provisioning**: Set `ADMIN_SESSION_SECRET` (64+ random hex chars) inside Vercel Environment Variables.
- [ ] **Audit Trail**: Log user logins, PIN resets, user creation/deletion, and CSV lead exports into an append-only `admin_audit_logs` table.
- [ ] **User Self-Refresh / Session Revocation Stamp**: Store a `pin_version` / `session_epoch` counter on user rows so changing someone's PIN immediately invalidates their older active cookies even before `12h` TTL expires.

### 2.6 Hosting & Cloud Infrastructure (`7.0 / 10`)
- [x] Hosted cleanly on Vercel (`digitallabourchowkv2.vercel.app`) synced to `github.com/suryanmandal/digitallabourchowkv2.git`.
- [x] Separated client-only `NEXT_PUBLIC_*` variables from server secrets (`SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_SESSION_SECRET`).
- [ ] **Custom Domain & SSL Check**: Bind production apex domain (`digitallabourchowk.com` / `www.digitallabourchowk.com`) with forced HTTPS + HSTS preload check.
- [ ] **Environment Separation**: Maintain separate Staging/Preview Supabase keys from Production DB so preview PR deployments never mutate production leads or blogs.

### 2.7 CI/CD & Version Control (`5.5 / 10`)
- [x] Nested repo clean with Conventional Commits (`1fc6e12`, `383fc3e`), zero `.env.local` or PII tracked in Git.
- [ ] **Add GitHub Actions Pipeline (`.github/workflows/ci.yml`)**: Automatically run on every PR/push:
  1. `npx tsc --noEmit`
  2. `npm run lint` (fix any ESLint warnings so CI stays strict)
  3. `npm run build`
  4. Unit + API integration tests
- [ ] **Branch Protection**: Require passing CI checks and PR review before merging into `main`.

### 2.8 Security & Compliance Hardening (`7.0 / 10`)
- [x] Eliminated SVG stored-XSS risk on `/api/upload`, protected `/dlc-hq` behind `/dlc-hq/login`, verified `401`/`403` isolation matrix (`12/12` checks passed).
- [x] Prevented raw `ipAddress` / `userAgent` tracking in local JSON fallback.
- [ ] **HTTP Security Headers (`next.config.mjs` `headers()`)**: Add `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and tailored `Content-Security-Policy` (allowing Supabase, Vimeo iframe, and Google Translate scripts).
- [ ] **File Magic-Byte Inspection & Upload Quotas**: Validate uploaded image binary headers (`JPEG`/`PNG`/`WebP`) in `/api/upload`, not just `file.type`.
- [ ] **DPDP Compliance**: Add lead data-retention TTL policy and mask/scrub PII fields in error logs.

### 2.9 Rate Limiting & Abuse Defense (`6.0 / 10`)
- [x] 10-second per-IP rate limit + hidden field honeypot on `POST /api/contact`.
- [x] 5-attempt / 60-second IP lockout on `POST /api/dlc-hq/auth`.
- [ ] **Distributed Store**: Migrate in-memory `Map` limiters (`rateLimitMap`, `loginFailures`) to **Upstash Redis / Vercel KV** (`@upstash/ratelimit`) so brute-force limits hold consistently across serverless Edge & Lambda isolates.
- [ ] **Turnstile / WAF**: Enable Cloudflare / Vercel Attack Challenge Mode or invisible Cloudflare Turnstile on high-abuse public submission forms if bot spam spikes.

### 2.10 Caching, Media & CDN Delivery (`8.0 / 10`)
- [x] Converted 11 worker trade animations (`19.02 MB → 3.83 MB`), 404 animation (`1.6 MB → 452 KB`), business dropdown thumbnails (`3.7 MB → 236 KB`), and bento photos (`3.0 MB → 500 KB`) to optimized `.webp`.
- [x] Enabled `formats: ['image/avif', 'image/webp']` in `next.config.mjs` and restricted `priority` to LCP assets.
- [ ] **API & ISR Caching**: Replace unconditional `force-dynamic` on public `GET /api/blogs` / `GET /api/event-banner` reads with tag-based revalidation (`unstable_cache` + `revalidateTag('blogs')`, `revalidateTag('event-banner')` triggered on mutations) for instant edge cache hits.
- [ ] **Prune Orphaned Legacy Media**: Delete unreferenced legacy `.gif`/`.jpg` backups inside `public/` after final release tag to keep repo & deployment bundles slim.

### 2.11 Error Tracking & Logs (`4.0 / 10`)
- [ ] **App Router Error Boundaries**: Create `app/error.tsx`, `app/global-error.tsx`, and `app/dlc-hq/error.tsx` so runtime exceptions show clean recovery UI instead of blank screens.
- [ ] **Sentry Integration (`@sentry/nextjs`)**: Capture uncaught client/server/Edge exceptions with automatic stack traces and `beforeSend` scrubbing of phone/email/PIN fields.
- [ ] **Structured JSON Logging**: Replace ad-hoc `console.log` / `console.error` strings with structured `{ level, route, timestamp, requestId, errCode }` logs.

### 2.12 Monitoring, Health Checks & Alerts (`3.5 / 10`)
- [ ] **Create `/api/health` Endpoint**: Lightweight health route verifying Supabase DB connectivity + required env vars (`NEXT_PUBLIC_SUPABASE_URL`, `ADMIN_SESSION_SECRET`), returning `200` healthy / `503` degraded.
- [ ] **External Uptime & Synthetic Probes**: Configure BetterStack / UptimeRobot polling `/`, `/cost-estimator`, and `/api/health` every 1–5 minutes with multi-region checks.
- [ ] **Actionable Alerting**: Route alerts for `5xx` spikes, `/api/contact` failure rate, Supabase quota saturation, or repeated `/api/dlc-hq/auth` `429` lockouts to Slack/Email.
- [ ] **Real-User Monitoring (RUM)**: Enable `@vercel/analytics` + `@vercel/speed-insights` for live LCP/INP/CLS telemetry across Indian 4G mobile networks.

### 2.13 Automated Testing & QA (`4.0 / 10`)
- [x] Verified clean `npx tsc --noEmit`, browser desktop/mobile visual checks, and 12-case live `/api/dlc-hq/*` auth/permission curl checks.
- [ ] **Unit Tests (Vitest)**: Test Cost Estimator calculations, phone normalization (`91`/`0`/regex), `sanitizeString`, `hasPermission`, and `verifyPin` / `verifySessionToken`.
- [ ] **API Integration Tests**: Automate the full `401` / `403` / `200` permission matrix (`POST /api/contact`, `/api/blogs`, `/api/dlc-hq/*`) on every commit.
- [ ] **E2E Browser Tests (Playwright)**: Automate happy paths & mobile responsiveness across Home Hero Lead form, `/business#<hash>` dropdown sync, `/cost-estimator`, and `/dlc-hq/login` → `/dlc-hq/inquiries`.

### 2.14 Scalability & Serverless Architecture (`6.5 / 10`)
- [x] Stateless signed session tokens require zero sticky server sessions; lazy Supabase client initialization prevents build failures.
- [ ] **Eliminate Non-Idempotent Filesystem Writes**: Fully remove `fs.writeFileSync` from `blogs/route.ts` and `event-banner/route.ts` in production so horizontal scaling across Vercel Lambda instances has 100% single-source consistency.
- [ ] **Pagination & Query Limits**: Add server-side `.range(offset, offset + limit)` pagination to `/api/blogs` and `/api/contact` before `inquiries` / `blogs` grow into thousands of rows.

### 2.15 SEO & Crawler Governance (`7.5 / 10`)
- [x] Added `app/robots.ts` (`Disallow: ["/dlc-hq/", "/api/"]`) and `X-Robots-Tag: noindex, nofollow, noarchive` middleware headers.
- [x] Preserved legacy WordPress/old-route URL equity via `301` permanent redirects in `next.config.mjs`.
- [ ] **Dynamic `app/sitemap.ts`**: Auto-generate XML sitemap covering all static pages plus live published `/blog/[slug]` articles from Supabase.
- [ ] **Rich Schema.org & Canonical Tags**: Add JSON-LD (`Organization`, `FAQPage` on Home/Cost Estimator, `Article` on Blogs) and `metadataBase` / OpenGraph images.

---

## 3. Fast-Track Action Plan to Reach `10 / 10`

### Phase A — P0 Blockers (Do Right Before Live Promotion)
1. **Run `CREATE TABLE public.admin_users` & `site_settings` in Supabase SQL Editor** and migrate `event-banner` + `blogs` writes strictly off local `fs` onto Supabase.
2. **Set `ADMIN_SESSION_SECRET` in Vercel Environment Variables** and initialize your real Primary Admin account on `/dlc-hq/login`.
3. **Fix `DELETE /api/blogs` `slug` vs `id` mismatch** and add `headers()` security headers in `next.config.mjs`.

### Phase B — P1 Production Hardening (First 1–2 Weeks Post-Launch)
4. **Add `app/error.tsx`, `/api/health`, and Sentry** + `@vercel/speed-insights`.
5. **Replace in-memory rate limits with Upstash Redis** (`@upstash/ratelimit`) on `/api/contact` and `/api/dlc-hq/auth`.
6. **Add GitHub Actions CI + Vitest/Playwright smoke tests** + `app/sitemap.ts`.

### Phase C — P2 Architectural Excellence
7. **Modularize `Home.tsx` & `cost-estimator/page.tsx`** per `Refactoring_Blueprint.md` + add API cursor/page pagination.

---

## 4. "What Special We Can Make" — High-ROI Product & Engineering Differentiators

Once P0–P1 stability is locked in, these targeted enhancements turn `dlc-website-v2` into a defensible construction-tech growth moat:

1. **Instant WhatsApp + Lead Pipeline CRM inside `/dlc-hq/inquiries` (`leads_pipeline`)**:  
   Add lead lifecycle tracking (`New` → `Called` → `Site Visit` → `Mobilized` → `Closed`), operator assignment, and follow-up SLA timers (e.g., flag any callback untouched for `> 15 mins`), paired with automated instant WhatsApp/Slack alerts to regional city leads when a `100+` worker contractor inquiry arrives.
2. **One-Click Branded PDF BOQ Export on `/cost-estimator`**:  
   After calculating city turnkey cost (`₹46.63 Lakhs` etc.), capture the lead phone number cleanly and stream a downloadable **Digital Labour Chowk Verified Cost & Material Estimate PDF** stamped with city rates, room breakdown, and 0%-middleman savings—boosting lead conversion dramatically.
3. **Database-Driven Cost Estimator City Rates Tab (`/dlc-hq/rates`)**:  
   Give pricing ops a dedicated user-gated tab in `/dlc-hq` to update city per-sqft rates dynamically in Supabase (`revalidating /cost-estimator`), eliminating code deployments whenever cement/steel/labour rates shift.
4. **Live Supply Pulse Badge & City Coverage Engine**:  
   Connect `3.5 Lakh+` worker and `Delhi NCR / Bengaluru / Patna` availability telemetry from Supabase/API cache so contractors see real regional trade availability right inside the Hero & Cost Estimator cards.
5. **Immutable Admin Security Audit Log (`/dlc-hq/audit`)**:  
   Give the Primary Admin a tamper-evident activity stream showing every login, PIN reset, permission grant, CSV export, and blog edit with timestamps—essential for enterprise partner due diligence and ISO/SOC2 readiness.
