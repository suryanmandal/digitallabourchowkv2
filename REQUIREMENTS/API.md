# Digital Labour Chowk — API & Integration Specification (`API.md`)

**Source of Truth**: `REQUIREMENTS/Prd.md`, `REQUIREMENTS/Architecture.md`, `REQUIREMENTS/Database.md`  
**Runtime**: Next.js App Router Route Handlers (`dlc-website-v2/app/api/*`)

---

## 1. Internal Route Handlers Overview

| Endpoint | Methods | Purpose | Auth Status (Current Code) |
| :--- | :--- | :--- | :--- |
| `/api/blogs` | `GET`, `POST`, `PUT`, `DELETE` | Fetch published/draft articles, recommendations, and manage CMS blog entries | Public `GET`; **Unprotected** `POST`/`PUT`/`DELETE` (Requires Admin Auth) |
| `/api/contact` | `POST`, `GET` | Submit contractor/worker lead inquiries; fetch inquiry records for admin review | Public `POST` (Rate-limited + Honeypot); **Unprotected** `GET` (Requires Admin Auth) |
| `/api/event-banner` | `GET`, `PUT` | Read and update the global header/site event announcement banner | Public `GET`; **Unprotected** `PUT` (Requires Admin Auth) |
| `/api/upload` | `POST` | Upload blog cover images to Supabase Storage (`blog-images` bucket) | **Unprotected** `POST` (Requires Admin Auth) |

> [!WARNING]
> **Production Auth Gap**: None of the mutating admin routes (`POST/PUT/DELETE /api/blogs`, `PUT /api/event-banner`, `POST /api/upload`) or PII-returning endpoints (`GET /api/contact`) currently verify an administrative session or bearer token. Implementing server-side authorization middleware before general production exposure is mandatory (see `REQUIREMENTS/Security_And_Audit.md`).

---

## 2. Endpoint Contracts

### 2.1 `/api/blogs` (`app/api/blogs/route.ts`)

#### `GET /api/blogs`
Fetches a single blog post, related recommendations, or a filtered list of blog posts from Supabase `blogs` (falling back to `data/blogs.json` if Supabase fails or returns empty).

- **Query Parameters**:
  - `id` (string, optional): Lookup post by `id` or `slug`. Returns `{ blog }`.
  - `slug` (string, optional): Lookup post by `slug`. Returns `{ blog }`.
  - `recommendFor` (string, optional): Slug of the current article; returns top matching category recommendations sorted by `views`.
  - `limit` (integer, optional, default `4` when `recommendFor` is set): Max recommendations returned.
  - `status` (string, optional): Filter by `"published"` or `"draft"`.
  - `postType` (string, optional): Filter by `"story"` or `"post"` (normalized cleanly).
  - `category` (string, optional): Exact match unless `"All"`.
  - `search` (string, optional): Case-insensitive substring match across `title`, `excerpt`, and `category`.
- **Responses**:
  - `200 OK`: `{ blog }` | `{ recommendations }` | `{ blogs, total }`
  - `404 Not Found`: `{ error: "Blog post not found" }`
  - `500 Internal Server Error`: `{ error: "Failed to fetch blogs" }`

#### `POST /api/blogs`
Creates a new blog post or web story.
- **Request Body (`application/json`)**:
  - `title` (string, **required**), `content` (string, **required**)
  - `postType` (`"story" | "post"`, optional, default `"post"`)
  - `category` (string, optional, default `"Industry Insights"`), `author` (string, optional, default `"DLC Editorial Team"`), `readTime` (string, optional, default `"4 min read"`), `coverImage` (string, optional, default `"/images/workers-site.jpg"`), `excerpt` (string, optional), `status` (`"published" | "draft"`, optional, default `"published"`), `tags` (`string[]`, optional)
- **Validation & Normalization**: Auto-generates URL-safe `slug` from `title`; appends a 4-digit timestamp suffix on slug collision.
- **Responses**:
  - `201 Created`: `{ success: true, blog }`
  - `400 Bad Request`: `{ error: "Title and content are required." }`
  - `500 Internal Server Error`: `{ error: "Failed to create blog post" }`

#### `PUT /api/blogs`
Updates an existing blog post in Supabase (`slug` match) and `data/blogs.json`.
- **Request Body (`application/json`)**: `id` (**required**) plus updatable fields (`title`, `category`, `author`, `readTime`, `coverImage`, `excerpt`, `content`, `status`, `postType`, `tags`, `views`).
- **Responses**: `200 OK` `{ success: true, blog }` | `400 Bad Request` (`{ error: "Blog ID is required." }`) | `404 Not Found` (`{ error: "Blog post not found" }`) | `500 Internal Server Error`.

#### `DELETE /api/blogs?id={id}`
Removes a post from `data/blogs.json` and Supabase `blogs`.
- **Query Parameters**: `id` (**required**). *(Known bug: local lookup matches `id`, whereas Supabase query filters `.eq("slug", id)`. Align to unified primary `id` or `slug` filter.)*
- **Responses**: `200 OK` `{ success: true, message: "Blog deleted successfully" }` | `400` (`{ error: "Blog ID is required." }`) | `404` | `500`.

---

### 2.2 `/api/contact` (`app/api/contact/route.ts`)

#### `POST /api/contact`
Captures construction hiring/consultation leads with strict sanitization, anti-bot checks, and dual persistence (Supabase `inquiries` + local `data/inquiries.json` fallback).

- **Rate Limiting**: In-memory per-IP cooldown of `10,000 ms` (10s) keyed by `x-forwarded-for` / `x-real-ip` -> returns `429 Too Many Requests` (`{ error: "Too many submissions. Please wait a few seconds before trying again." }`).
- **Anti-Bot Honeypot**: Hidden fields `hp_website` or `hp_company`; if populated, returns silent fake `200 OK` (`{ success: true, message: "Thank you for contacting us!" }`) without storing data.
- **Request Body (`application/json`)**:
  - `name` (string): Required unless `source === "Floating Builder Desk"` (defaults to `"Site Contractor"`). Regex `^[a-zA-Z\s.'-]+$`, 2–60 chars.
  - `phone` (string, **required**): Strips spaces/hyphens and leading `91`/`0`; must match Indian 10-digit mobile regex `^[6-9]\d{9}$`.
  - `email` (string, optional): Standard RFC email pattern, max 100 chars.
  - `type` (enum, optional, default `"Other"`): `"Contractor" | "General Contractor" | "Builder" | "Agency" | "Worker" | "Other"`.
  - `trade` (string, optional), `headcount` (string, optional), `city` (string, optional), `source` (string, optional, default `"Contact Page"`).
  - `message` (string, **required**): HTML-escaped via `sanitizeString`, 5–1500 chars.
- **Responses**:
  - `200 OK`: `{ success: true, message: "...", inquiryId, persistedToSupabase }`
  - `400 Bad Request`: `{ error: "<field-specific validation message>" }`
  - `429 Too Many Requests`: `{ error: "Too many submissions..." }`
  - `500 Internal Server Error`: `{ error: "Unable to process your inquiry right now. Please call our helpline directly." }`

#### `GET /api/contact`
Returns all inquiries sorted descending by `created_at` (prefers Supabase `inquiries`, falls back to `data/inquiries.json`).
- **Responses**: `200 OK` `{ success: true, source: "supabase" | "local-fallback" | "local", total, inquiries }` | `500`.

---

### 2.3 `/api/event-banner` (`app/api/event-banner/route.ts`)

#### `GET /api/event-banner`
Returns `{ success: true, banner }` from `data/event-banner.json` (with built-in *National Construction Summit #2026* fallback).

#### `PUT /api/event-banner`
Updates banner configuration (`isActive`, `badgeText`, `titlePrefix`, `titleMain`, `ctaText`, `ctaLink`, `showCountdown`, `targetDate`).
- **Validation**: `titlePrefix` and `titleMain` are **required** (`400 Bad Request` if missing).
- **Note**: Persists to local `data/event-banner.json`; migrate to Supabase `site_settings` table for multi-instance / Vercel serverless persistence.

---

### 2.4 `/api/upload` (`app/api/upload/route.ts`)

#### `POST /api/upload` (`dynamic = "force-dynamic"`)
Uploads cover assets (`multipart/form-data`, field `file`) to Supabase Storage bucket `"blog-images"` under `covers/{timestamp}-{rand}.{ext}`.
- **Constraints**:
  - Max file size: `5 MB` (`5 * 1024 * 1024` bytes) -> `400` on exceed.
  - Allowed MIME types: `image/jpeg`, `image/png`, `image/webp`, `image/gif`, `image/svg+xml`, `image/avif`. *(Security recommendation: disallow `image/svg+xml` or sanitize/force `Content-Disposition: attachment` to prevent stored XSS.)*
- **Responses**: `200 OK` `{ success: true, url, path }` | `400` | `500`.

---

## 3. External Services & Client Integrations

| Integration | Purpose | Direction | Configuration / Location |
| :--- | :--- | :--- | :--- |
| **DLC Onboarding / Auth Portal** | Contractor/Business login & order placement | Outbound redirect (`https://onboarding.digitallabourchowk.com/login`) | Hardcoded CTA links (`Header.tsx`, `Business`, `Hero`) |
| **Supabase PostgreSQL & Storage** | Persistent `blogs`, `inquiries`, and `blog-images` bucket | Server-side via `@supabase/supabase-js` (`lib/supabase.ts`) | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` |
| **Google Translate Widget** | Multilingual UI localization (`EN`, `HI`, regional) | Client-side script injection (`translate.google.com/translate_a/element.js`) | `components/GoogleTranslate.tsx` |
| **Vimeo Embed Player** | Corporate / walkthrough video playback | Iframe embed (`player.vimeo.com/video/1156756201`) | `Home.tsx`, `cost-estimator/page.tsx` |
| **Google Sheets Webhook** | Optional CRM lead forwarding | Planned / optional | `NEXT_PUBLIC_GOOGLE_SHEET_URL`, `GOOGLE_SHEETS_WEBHOOK_URL` |

---

## 4. Environment Variables

| Variable | Scope | Required | Purpose |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Public / Server | **Yes** | Supabase project URL (`https://...supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public / Server | **Yes** | Supabase public anonymous key |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server Only** | **Yes** | Bypasses RLS inside Route Handlers (`supabaseAdmin`) — **NEVER** prefix `NEXT_PUBLIC_` |
| `NEXT_PUBLIC_GOOGLE_SHEET_URL` | Public / Optional | No | Legacy Google Apps Script web app endpoint |
| `GOOGLE_SHEETS_WEBHOOK_URL` | Server Only / Optional | No | Server-side CRM webhook target |

---

## 5. Error Conventions & Fault Tolerance
- **Standard Error Shape**: `{ error: string }` paired with HTTP `400` (validation), `404` (resource missing), `429` (rate limit), or `500` (internal failure).
- **Graceful Degradation**: `/api/blogs` and `/api/contact` degrade to local JSON snapshots (`data/blogs.json`, `data/inquiries.json`) on Supabase transient failures, ensuring zero-downtime public reads during local development or database maintenance.
- **Privacy & PII Handling**: `inquiries` captures phone numbers, emails, IP addresses, and `user-agent` strings. Avoid returning raw IP/PII fields to non-admin clients and avoid logging phone/email payloads in plaintext server logs.
