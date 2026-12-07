# Digital Labour Chowk — Production Architecture & Refactoring Blueprint (`Refactoring_Blueprint.md`)

A practical engineering roadmap tailored to `dlc-website-v2` covering system architecture, Feature-Sliced / modular directory boundaries, universal `shared/ui` components, and zero-regression refactoring workflow.

---

## 1. Architecture Design & Design Thinking

`dlc-website-v2` follows a **Server-First Hybrid Next.js App Router Architecture**:
- **Public Marketing Pages**: Server Components (`app/**/page.tsx`) handle SEO metadata, initial static structure, and fast first paint; lightweight Client Islands (`"use client"`) encapsulate interactive calculators (`cost-estimator`), hash-synced persona tabs (`business`), GSAP/Framer visual timelines (`about-us`, `awards-recognition`), and form state (`contact-us`).
- **Boundary Separation**:
  - UI components must never contain raw validation regexes or database queries; Route Handlers (`app/api/*`) act as strict validation/sanitization boundaries in front of `lib/supabase.ts`.
  - Media delivery prioritizes native browser WebP/AVIF decoding over bloated GIFs (`public/workers-gif/*.webp`, `public/images/**/*.webp`), reserving `priority` strictly for LCP hero imagery.

---

## 2. Reusable Folder Structure (Modular / Feature-Sliced Adaptation)

Adapting Feature-Sliced Design (FSD) cleanly inside Next.js App Router avoids fighting `app/` file routing:

```text
dlc-website-v2/
├── app/                          # Routing shell ONLY (thin pages, metadata, layouts, api route handlers)
├── shared/                       # Cross-domain reusable primitives (zero business-domain imports)
│   ├── ui/                       # Universal design-system blocks (HeroSection, FaqAccordion, CtaBanner, MediaModal, CarouselControls)
│   ├── lib/                      # Sanitization, formatters, supabase clients, cn()
│   └── config/                   # Brand tokens, nav links, helpline/portal constants
├── features/                     # Isolated business workflows & interactive calculators
│   ├── cost-estimator/           # Calculator engine + city rates table
│   ├── lead-capture/             # Contact form + Floating Builder Desk submission hooks
│   ├── business-tiers/           # Hash-synced Contractor/EPC/Builder/Agency stories & SVG telemetry
│   └── worker-trades/            # 11-trade catalog & animated showcase
├── entities/                     # Domain data schemas & fetchers (Blog, Inquiry, Award, EventBanner)
└── public/                       # Optimized WebP/AVIF/SVG static assets
```

---

## 3. Universal Components (`shared/ui`) Consolidation Targets

Analysis of `dlc-website-v2` reveals repeated UI patterns across routes that are prime candidates for extraction into `shared/ui/`:

| Target Component | Currently Duplicated Across | Proposed Props / Responsibility |
| :--- | :--- | :--- |
| `<PageHero />` | `about-us`, `awards-recognition`, `media-coverage`, `partnerships`, `business`, `cost-estimator` | `eyebrow`, `title`, `subtitle`, `variant` (`"dark-grid" \| "light"`), `ctaSlot` |
| `<FaqAccordion />` | `Home.tsx`, `about-us/page.tsx`, `cost-estimator/page.tsx` | `items: { q: string; a: string }[]`, `compact?: boolean`, `videoPreviewSlot?` |
| `<ActionCtaBanner />` | `awards-recognition/page.tsx`, `cost-estimator/page.tsx`, `Home.tsx` | `heading`, `subtext`, `primaryCta`, `secondaryCta`, `theme` (`"zoho-cobalt" \| "navy-dark"`), outer `bg-white py-6` wrapper |
| `<MediaCarousel />` | `Home.tsx` (News), `awards-recognition/page.tsx` (Timeline/Grid), `testing/page.tsx` | Responsive desktop grid + mobile horizontal snap/arrow controls |
| `<MediaLightbox />` | `awards-recognition/page.tsx`, `media-coverage/page.tsx` | Accessible `<dialog>` / Escape-key trap + zoom preview |

---

## 4. Safe Production Refactoring Workflow

1. **Snapshot Baseline**: Capture HTTP `200` route status + `npx tsc --noEmit` green baseline + desktop/mobile screenshots of target routes before touching files.
2. **Extract Without Changing Behavior**: Move duplicated UI (e.g., `<ActionCtaBanner />`) into `shared/ui/` with props defaulting to exact current styling/spacing (`bg-white py-6` gaps, Zoho cobalt / Navy themes).
3. **Swap One Route at a Time**: Replace inline JSX on one page (`cost-estimator` -> `awards-recognition`), run `npx tsc --noEmit`, and visually verify in the live dev server (`localhost:3001`).
4. **Centralize Domain Data**: Move hardcoded page arrays (awards, partnerships, trades, FAQs) into typed modules under `entities/` so copy edits happen in one file rather than inside JSX trees.
5. **Cleanup & Dead-Asset Pruning**: Once routes pass visual & isolated build verification, remove unreferenced legacy `.gif`/`.jpg` duplicates (`workers-gif/*.gif`, `business-dropdown/*.jpg`, `about-us/bento-*.jpg`, `general/404.gif`) after confirming `grep` returns zero remaining code references.
