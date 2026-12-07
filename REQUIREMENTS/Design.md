# Digital Labour Chowk (DLC) V2 — Visual Identity & Design System (`Design.md`)

**Source of Truth**: Manager-approved *DLC Social Media Visual Identity System* & *600-Family Color Scale*  
**Status**: Enforced across `app/layout.tsx`, `app/globals.css`, `tailwind.config.ts`, and `app/**` + `components/**`.

---

## 1. Brand Palette & 600-Family Color System

The DLC V2 visual identity is anchored by **Primary 600 (`#2120EA`)**, paired with crisp **Base White (`#FFFFFF`)**, **Light 600 (`#F1F4F9`)**, **Dark 600 (`#1E1926`)**, **Muted 600 (`#78787C`)**, **Supporting Black (`#00000A`)**, and semantic **600-family** highlights.

### 1.1 Approved 600-Family Token Matrix

| Semantic Token | Family Step | Hex Code | Contrast Grade | CSS Variable | Approved Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Base White** | Base | `#FFFFFF` | `AAA` (vs Dark/Primary) | `--dlc-white` | Main page backgrounds, cards, light headers, high-whitespace rhythm |
| **Supporting Black** | Support | `#00000A` | `AAA` | `--dlc-black` | Maximum-contrast copy, print/monochrome brand marks |
| **Primary** | **Primary 600** | `#2120EA` | `AAA` | `--dlc-primary` | Brand anchor, primary CTAs, active nav states, dropdown 3px top accents, statistics |
| **Primary Hover** *(step)* | Primary 700 | `#1A1ABB` | `AAA` | `--dlc-primary-hover` | Button `:hover` / focus-visible darkened interaction step |
| **Primary Deep** *(step)* | Primary 800 | `#14138C` | `AAA` | `--dlc-primary-dark` | Deep hero/banner blue surfaces and active borders |
| **Light** | **Light 600** | `#F1F4F9` | `AAA` (with `#1E1926`) | `--dlc-light` | Subtle container backgrounds, table headers, hover fills, soft pills |
| **Muted** | **Muted 600** | `#78787C` | `AAA` (on dark) / `AA+` (on white) | `--dlc-muted` | Long-form descriptions, secondary subtitles, metadata captions |
| **Dark** | **Dark 600** | `#1E1926` | `AAA` | `--dlc-dark` | Primary headlines, dark architectural sections, footer/hero dark panels |
| **Info** | **Info 600** | `#00A2FF` | `APCA 58` (bright accent) | `--dlc-info` | Informational badges, live telemetry highlights, interactive accents |
| **Danger** | **Danger 600** | `#FF0008` | `AA` | `--dlc-danger` | Alerts, error messages, urgent notices, validation feedback |
| **Warning** | **Warning 600** | `#FFBB3D` | `AA` (with Dark `#1E1926` text) | `--dlc-warning` | Star ratings, secondary emphasis, caution notices |
| **Success** | **Success 600** | `#00CA98` | `AA` (with Dark `#1E1926` text) | `--dlc-success` | Verified checkmarks, 0% commission indicators, growth stats |
| **Secondary** | **Secondary 600** | `#FF0076` | `AA` | `--dlc-secondary` | High-energy campaign highlights, featured callout accents |

> [!IMPORTANT]
> **WCAG Contrast Rule for Bright 600 Accents**: `#00A2FF` (`Info 600`), `#FFBB3D` (`Warning 600`), and `#00CA98` (`Success 600`) carry high luminance. Avoid placing `#FFFFFF` text on `#FFBB3D` or `#00CA98` backgrounds; pair them with **Dark 600 (`#1E1926`) / Black (`#00000A`)** text or use tinted light pills (`bg-[#00CA98]/15 text-[#1E1926]`) with `#00CA98` icons/accents.

---

## 2. Typography System (`Poppins` + `Roboto`)

DLC uses a clean dual-typeface system: **Poppins leads, Roboto supports**.

### 2.1 Typeface Assignment

| Role | Font Family | CSS Variable / Tailwind Class | Weights Loaded | Elements Covered |
| :--- | :--- | :--- | :--- | :--- |
| **Headlines, Stats & CTAs** | **Poppins** | `--font-poppins` / `font-heading` (`font-display`) | `500`, `600`, `700`, `800` | `h1`–`h6`, campaign headlines, subheadings, KPI numbers & stats (`.tabular-nums`), action CTA buttons (`button`), section eyebrows |
| **Descriptions, Body & UI Data** | **Roboto** | `--font-roboto` / `font-sans` | `400`, `500`, `700` | `body` default, descriptive paragraphs (`p`), list items (`li`), data tables (`th`/`td`), form labels/inputs, meta captions |

*(Engineering Reconciliation Note: Within the manager's PDF, Page 1 & the primary creative specification assign CTAs to **Poppins**, whereas two summary tables mention **Roboto** for CTAs. To preserve brand consistency across the web UI, web buttons/CTAs enforce **Poppins SemiBold (`600`)** alongside headings and stats, while all descriptions, tables, and form inputs use **Roboto**.)*

### 2.2 Responsive Web Scale (Adapted from `1080px` Brand Creative Spec)

| Element | Creative Spec (`1080px`) | Web Responsive Tailwind Scale | Font | Weight |
| :--- | :--- | :--- | :--- | :--- |
| **Main Heading (`H1`)** | `70px`, `1.1x` | `text-3xl sm:text-5xl lg:text-[56px]` (`leading-[1.1]`) | **Poppins** | Bold / ExtraBold (`700–800`) |
| **Subheading (`H2/H3`)** | `30px`, `1.25x` | `text-xl sm:text-2xl lg:text-[30px]` (`leading-[1.25]`) | **Poppins** | SemiBold / Bold (`600–700`) |
| **Key Numbers / Stats** | `50–65px` | `text-3xl sm:text-5xl` (`tabular-nums`) | **Poppins** | Bold (`700–800`) |
| **Call to Action (CTA)** | `20–24px`, `1.2x` | `text-sm sm:text-base` | **Poppins** | SemiBold (`600–700`) |
| **Normal Body / Descriptions** | `25px`, `1.4x` | `text-base sm:text-[17px]` (`leading-relaxed`) | **Roboto** | Regular (`400`) |
| **Bullet Pointers / Tables / Inputs** | `18px`, `1.35x` | `text-sm sm:text-[15px]` | **Roboto** | Regular / Medium (`400–500`) |

---

## 3. Logo Usage & Clear Space Standards

Always preserve at least **`1×` height of the DLC symbol** as minimum clear space on all four sides:
- **Blue with ™ (`#2120EA`)**: Primary variation on `#FFFFFF` or `#F1F4F9` light backgrounds.
- **White with ™ (`#FFFFFF`)**: Primary variation on Dark (`#1E1926` / `#00000A`) or Primary Blue (`#2120EA` / `#14138C`) overlays.
- **Black with ™ (`#00000A`)**: Secondary variation for monochrome, grayscale print, or high-contrast documents.

---

## 4. Imagery & Iconography Standards

- **Authentic Real-World Photography Only**: Showcase real construction sites, real civil teams, real skilled tradesmen at work, and inclusive workforce environments.
- **Strict Prohibitions**: Avoid 3D cartoon renders, stylized cartoon worker characters, or synthetic AI workforce scenes in new photography slots.
- **Iconography**: Flat 2D monoline stroke icons with uniform geometric stroke (`strokeWidth={1.5}`–`2.0`), colored `#2120EA` (Primary 600), `#1E1926` (Dark 600), or semantic 600-series accents on clean white/light (`#F1F4F9`) containers.

---

## 5. Layout, Elevation & Borders

- **Container Max Width**: `max-w-7xl` (`1280px`) centered with `px-4 sm:px-8 lg:px-12`.
- **Nav Top Accent Border**: `border-t-[3px] border-t-[#2120EA]` on dropdown containers; surface `#FFFFFF` with subtle `#F1F4F9` hover rows.
- **Border Radii**: Buttons `rounded-lg` / `rounded-full` pill CTAs; feature cards `rounded-xl`–`rounded-2xl`; stat badges `rounded-full`.
