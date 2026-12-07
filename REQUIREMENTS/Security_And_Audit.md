# Digital Labour Chowk — Security, QA & Production Readiness Audit (`Security_And_Audit.md`)

**Audit Date**: 2026-12-07  
**Scope**: `dlc-website-v2` Next.js 14/15 App Router marketing site, CMS (`/admin`), and Route Handlers (`/api/*`)  
**Overall Launch Verdict**: **READY WITH WARNINGS** *(Public marketing site is production-grade; `/admin/*` and mutating `/api/*` endpoints MUST be gated by server-side auth before public indexing or external admin use.)*

> [!NOTE]
> Why this replaces generic Auth / QA / Debugging / SRE prompts: End-user login and worker/contractor workflows live externally at `https://onboarding.digitallabourchowk.com/login`. Therefore, generic signup/password/RBAC implementation docs are out of scope for `dlc-website-v2`; security efforts here focus strictly on protecting the internal CMS, inquiry PII, upload pipeline, and runtime reliability.

---

## 1. Security Findings & Remediation Matrix

| Severity | Area | Finding in Current Code | Required Fix |
| :--- | :--- | :--- | :--- |
| **CRITICAL** | Admin UI & Mutating APIs | `app/admin/layout.tsx` (`/admin`, `/admin/blogs`, `/admin/event-banner`), `POST/PUT/DELETE /api/blogs`, `PUT /api/event-banner`, `POST /api/upload`, and `GET /api/contact` have **zero authentication or session checks**. Anyone hitting these URLs can modify site banners/blogs, upload files, or read contractor PII (`inquiries`). | Add server-side Admin Auth middleware (`middleware.ts` + Supabase Auth / signed HTTP-only admin cookie) verifying session/role before serving `/admin/*` or accepting `/api/upload`, `/api/event-banner` (`PUT`), `/api/blogs` (`POST/PUT/DELETE`), and `/api/contact` (`GET`). |
| **HIGH** | File Upload (`/api/upload`) | `ALLOWED_TYPES` in `app/api/upload/route.ts` permits `image/svg+xml`. Unsanitized SVG uploads can execute embedded JavaScript (Stored XSS) if opened directly on the origin or CDN domain. | Remove `image/svg+xml` from `ALLOWED_TYPES` (or restrict to raster `jpeg`, `png`, `webp`, `avif`, `gif`), enforce server-side auth, and validate magic bytes. |
| **HIGH** | Production Persistence (`event-banner`) | `/api/event-banner` (`PUT`) writes strictly to `data/event-banner.json` via `fs.writeFileSync`. Serverless hosts (Vercel) have immutable deployment filesystems, causing banner updates to fail or vanish across cold starts. | Store banner state in Supabase (`site_settings` table) with an in-memory cache (`revalidateTag('event-banner')`). |
| **MEDIUM** | Data Consistency (`DELETE /api/blogs`) | `app/api/blogs/route.ts` deletes locally by `id` (`b.id === id`), while the Supabase delete filters `.eq("slug", id)`. Deleting a blog by numeric/string `id` leaves the row intact in Supabase! | Unify identifier contract: pass explicit `id` (or `slug`) and filter `.eq("id", id).or(slug.eq...)` consistently across local and Supabase layers. |
| **MEDIUM** | Distributed Rate Limiting (`/api/contact`) | `rateLimitMap` in `app/api/contact/route.ts` uses an in-memory `Map` per Node isolate, which resets on serverless cold starts and isn't shared across Edge/Lambda instances. | Back rate limiting with Upstash Redis / Vercel KV (or Cloudflare WAF rules on `/api/contact`) for multi-instance enforcement. |
| **LOW** | PII & Logging Hygiene | `data/inquiries.json` records `ipAddress` and `userAgent`. Verify `SUPABASE_SERVICE_ROLE_KEY` is never exposed with `NEXT_PUBLIC_`. | Apply retention limits on raw IP logs and ensure `NEXT_PUBLIC_*` never mirrors server secrets. |

---

## 2. Production QA & Core User Journey Checklist

- **Public Personas & Navigation**:
  - `Home` (`/`), `About Us` (`/about-us`), `Worker` (`/worker`), `Business` (`/business#<tier>`), `Cost Estimator` (`/cost-estimator`), `Awards` (`/awards-recognition`), `Media Coverage` (`/media-coverage`), `Partnerships` (`/partnerships`), `Blogs` (`/blogs`), `Contact` (`/contact-us`).
  - Verify hash deep-links (`/business#contractor`, `#general-contractor`, `#builder-developer`, `#staffing-agency`) sync cleanly with desktop & mobile Header dropdowns.
  - Verify `404` fallback renders `/general/404.webp` cleanly.
- **Forms & Lead Flows**:
  - Happy path `POST /api/contact` with valid 10-digit Indian phone (`^[6-9]\d{9}$`), error feedback on invalid phone, honeypot silent `200`, cooldown `429` within 10s.
- **Asset Performance & Media Budget**:
  - Animated worker illustrations (`/workers-gif/*.webp`) + dropdown/bento WebP assets load via CDN/Next.js `<Image>` optimization (`formats: ['image/avif', 'image/webp']`) with `loading="eager"` restricted strictly to top-3 above-the-fold cards.

---

## 3. SRE Monitoring & Backup Strategy (Right-Sized for Production)

- **Uptime & Synthetic Checks**: External monitor (Vercel Checks / BetterStack / UptimeRobot) polling `/`, `/business`, `/api/blogs?limit=1` every 5 minutes.
- **Runtime Errors**: Vercel Runtime Logs + Sentry (`@sentry/nextjs`) capturing `500` responses in `/api/contact` and `/api/blogs` without logging phone/email PII payloads.
- **Web Vitals**: Next.js / Vercel Speed Insights tracking LCP (`< 2.5s`), CLS (`< 0.1`), and INP (`< 200ms`) after `.webp` asset migration.
- **Backups**: Daily automated Supabase PostgreSQL PITR / snapshot backups for `blogs` and `inquiries`.
