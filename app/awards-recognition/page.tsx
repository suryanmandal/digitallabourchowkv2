"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Trophy,
  ArrowRight,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface AwardItem {
  id: string;
  title: string;
  org: string;
  year: string;
  image: string;
  desc: string;
  badge: string;
}

const TIMELINE_YEARS = ["All", "2021", "2022", "2023", "2024", "2025", "2026"] as const;
type TimelineFilter = (typeof TIMELINE_YEARS)[number];

const AWARDS: AwardItem[] = [
  {
    id: "hitachi-2022",
    title: "Hitachi National Innovation Challenge Winner",
    org: "Hitachi India & Kerala Startup Mission (KSUM)",
    year: "2022",
    image: "/images/for-collaboration/recognitions/recog-4.webp",
    badge: "National Honor",
    desc: "Selected as the winning social enterprise for transforming blue-collar construction labor logistics through digital platforms.",
  },
  {
    id: "naredco-2023",
    title: "Best Startup Award",
    org: "NAREDCO (National Real Estate Development Council)",
    year: "2023",
    image: "/images/for-collaboration/recognitions/recog-3.webp",
    badge: "Industry Honor",
    desc: "Awarded for exceptional innovation in manpower supply and safety standards across national real estate and infrastructure projects.",
  },
  {
    id: "msme-impact-2023",
    title: "Champion of Impact Award",
    org: "Ministry of MSME & Social Enterprise Forum",
    year: "2023",
    image: "/images/for-collaboration/recognitions/recog-2.webp",
    badge: "Ministry Honor",
    desc: "Honoring grassroots socioeconomic impact in enabling direct bank payments and wage security for daily-wage artisans.",
  },
  {
    id: "bia-startup-india-2022",
    title: "BIA & Startup India Recognition",
    org: "Bihar Industrial Association & DPIIT, Govt of India",
    year: "2022",
    image: "/images/for-collaboration/recognitions/recog-1.webp",
    badge: "Govt Recognition",
    desc: "State-level entrepreneurship award celebrating DLC as a breakthrough digital employment exchange incubated at CIMPS.",
  },
  {
    id: "stpi-it-2023",
    title: "Best Startup Initiative in the IT Sector",
    org: "STPI & IT Ministry Consortium",
    year: "2023",
    image: "/images/for-collaboration/recognitions/recog-5.webp",
    badge: "Tech Excellence",
    desc: "Recognizing high-speed geo-fenced biometric muster roll technology deployed across commercial construction sites.",
  },
  {
    id: "tie-global-2023",
    title: "TiE Global Summit Recognition",
    org: "TiE (The Indus Entrepreneurs)",
    year: "2023",
    image: "/images/for-collaboration/recognitions/recog-6.webp",
    badge: "Global Showcase",
    desc: "Showcased at the TiE Global Summit as an exemplary tech-for-good platform organizing informal blue-collar sectors.",
  },
  {
    id: "nasscom-2024",
    title: "NASSCOM 10,000 Startups Showcase",
    org: "NASSCOM",
    year: "2024",
    image: "/images/for-collaboration/recognitions/recog-7.webp",
    badge: "National Cohort",
    desc: "Selected for national enterprise incubation and scale under NASSCOM's flagship technology startup cohort.",
  },
  {
    id: "cimps-2021",
    title: "CIMPS Social Innovation Fellowship",
    org: "Centre for Innovation in Management and Public Systems",
    year: "2021",
    image: "/images/for-collaboration/recognitions/recog-8.webp",
    badge: "Foundation Grant",
    desc: "Foundation incubation grant and institutional mentorship for solving labor migration and roadside labor chowk vulnerabilities.",
  },
];

const IMPACT_METRICS = [
  { value: "3,50,000+", label: "Verified Workers" },
  { value: "20,000+", label: "Trusted Contractors" },
  { value: "850+", label: "Enterprise Builders" },
  { value: "15+", label: "Industrial Hubs" },
  { value: "50+", label: "Honors Tracked" },
];

/** Shared recognition card used across both the 4x2 grid and horizontal year timeline row. */
function AwardCard({
  award,
  onInspect,
  className = "",
}: {
  award: AwardItem;
  onInspect: (award: AwardItem) => void;
  className?: string;
}) {
  return (
    <article
      className={`award-card bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group ${className}`}
    >
      <div>
        <div
          className="relative w-full h-48 bg-slate-100 overflow-hidden cursor-pointer"
          onClick={() => onInspect(award)}
        >
          <Image
            src={award.image}
            alt={award.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
            <div className="px-3 py-1.5 rounded-full bg-black/65 text-xs font-bold flex items-center gap-1.5 backdrop-blur-xs">
              <Maximize2 className="w-3.5 h-3.5" />
              <span>View Award</span>
            </div>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[#2120EA] uppercase tracking-wider tabular-nums">
              {award.year}
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-100">
              {award.badge}
            </span>
          </div>

          <h3 className="text-base font-bold text-slate-900 group-hover:text-[#2120EA] transition-colors mb-1 line-clamp-2">
            {award.title}
          </h3>

          <p className="text-xs font-semibold text-slate-500 mb-2 line-clamp-2">{award.org}</p>

          <p className="text-xs text-slate-600 font-normal leading-relaxed line-clamp-3">
            {award.desc}
          </p>
        </div>
      </div>

      <div className="p-5 pt-0">
        <button
          type="button"
          onClick={() => onInspect(award)}
          className="w-full py-2 rounded-lg bg-slate-50 hover:bg-blue-50 text-[#2120EA] text-xs font-bold border border-slate-200/80 transition-colors flex items-center justify-center gap-1.5"
        >
          <Trophy className="w-3.5 h-3.5" />
          <span>Inspect Certificate</span>
        </button>
      </div>
    </article>
  );
}

/** Monoline architectural SVG depicting a tower crane, scaffolding, construction site, and labourers. */
function ConstructionSiteMonolineArt() {
  return (
    <svg
      viewBox="0 0 680 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pointer-events-none select-none absolute bottom-0 right-0 w-[340px] sm:w-[480px] lg:w-[620px] h-auto text-white/25 [mask-image:linear-gradient(to_right,transparent_0%,black_22%)]"
    >
      <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        {/* Ground baseline */}
        <path d="M20 326 H670" />
        <path d="M55 332 H210" strokeOpacity="0.6" />
        <path d="M350 332 H645" strokeOpacity="0.6" />

        {/* === TOWER CRANE (Right-Center) === */}
        {/* Crane Concrete Base & Anchor */}
        <path d="M402 326 V310 H448 V326" />
        <path d="M408 310 L414 298 H436 L442 310" />
        {/* Crane Vertical Lattice Mast */}
        <path d="M416 298 V62" />
        <path d="M434 298 V62" />
        {/* Mast X-bracing segments */}
        <path d="M416 298 L434 274 M434 298 L416 274 M416 274 H434" />
        <path d="M416 274 L434 250 M434 274 L416 250 M416 250 H434" />
        <path d="M416 250 L434 226 M434 250 L416 226 M416 226 H434" />
        <path d="M416 226 L434 202 M434 226 L416 202 M416 202 H434" />
        <path d="M416 202 L434 178 M434 202 L416 178 M416 178 H434" />
        <path d="M416 178 L434 154 M434 178 L416 154 M416 154 H434" />
        <path d="M416 154 L434 130 M434 154 L416 130 M416 130 H434" />
        <path d="M416 130 L434 106 M434 130 L416 106 M416 106 H434" />
        <path d="M416 106 L434 82 M434 106 L416 82 M416 82 H434" />

        {/* Slewing Ring & Operator Cab */}
        <rect x="410" y="68" width="30" height="14" rx="1" />
        <rect x="394" y="64" width="16" height="20" rx="2" />
        <path d="M398 69 H407 V77 H398 Z" />

        {/* Crane Apex Tower Top */}
        <path d="M415 68 L425 22 L435 68" />
        <circle cx="425" cy="22" r="2.5" />

        {/* Counter-Jib (Right) & Counterweights */}
        <path d="M435 50 H520 V64 H435" />
        <path d="M446 50 L460 64 M460 50 L474 64 M474 50 L488 64 M488 50 L502 64" />
        <rect x="492" y="64" width="22" height="16" rx="1" />
        <path d="M498 64 V80 M506 64 V80" />
        <path d="M425 22 L512 50" />

        {/* Main Horizontal Jib Boom (Extending Left) */}
        <path d="M168 64 H415" />
        <path d="M180 50 H415" />
        <path d="M168 64 L180 50" />
        {/* Jib Truss Diagonals */}
        <path d="M180 50 L195 64 L210 50 L225 64 L240 50 L255 64 L270 50 L285 64 L300 50 L315 64 L330 50 L345 64 L360 50 L375 64 L390 50 L405 64" />
        {/* Jib Suspension Tie Cables */}
        <path d="M425 22 L288 50" />
        <path d="M425 22 L195 50" />

        {/* Crane Trolley, Hoist Cables & Suspended Steel Load */}
        <rect x="242" y="64" width="24" height="8" rx="1" />
        <path d="M250 72 V136" />
        <path d="M258 72 V136" />
        <rect x="248" y="136" width="12" height="8" rx="1" />
        <path d="M254 144 V152 C254 157 248 158 247 154" />
        {/* Slings + Suspended Steel Beam */}
        <path d="M251 154 L224 176 M251 154 L278 176" />
        <rect x="214" y="176" width="76" height="9" rx="1" />
        <path d="M214 180.5 H290" />

        {/* === UNDER-CONSTRUCTION MULTI-STORY STRUCTURE (Background Right) === */}
        {/* Main Structural Frame Floors */}
        <path d="M454 326 V136 H656 V326" />
        {/* Horizontal Floor Slabs */}
        <path d="M454 184 H656 M454 190 H656" />
        <path d="M454 234 H656 M454 240 H656" />
        <path d="M454 282 H656 M454 288 H656" />
        {/* Vertical Columns */}
        <path d="M498 136 V326 M552 136 V326 M606 136 V326" />
        {/* Exposed Roof Rebar / Starter Bars */}
        <path d="M454 136 V118 M460 136 V122 M498 136 V116 M504 136 V122 M552 136 V116 M558 136 V122 M606 136 V118 M656 136 V118" />
        {/* Top Floor Safety Guardrails */}
        <path d="M454 126 H656" strokeDasharray="4 3" />
        {/* Exterior Scaffolding Bay & X-Bracing */}
        <path d="M512 184 L552 234 M552 184 L512 234" strokeOpacity="0.7" />
        <path d="M566 234 L606 282 M606 234 L566 282" strokeOpacity="0.7" />
        {/* Diagonal Ladder between Floor 1 & 2 */}
        <path d="M472 282 L486 240 M480 282 L494 240" />
        <path d="M474 274 H482 M477 265 H485 M480 256 H488 M483 247 H491" />
        {/* Bricks / Masonry Wall Block Section */}
        <path d="M606 254 H656 M606 264 H656 M606 274 H656" strokeOpacity="0.55" />
        <path d="M622 240 V254 M640 240 V254 M614 254 V264 M632 254 V264 M648 254 V264" strokeOpacity="0.55" />

        {/* === WORKER 1 (Site Engineer / Supervisor on 2nd Floor Deck Signaling Crane) === */}
        {/* Hardhat */}
        <path d="M466 158 C466 153 474 153 474 158 Z" />
        <path d="M464 158 H476" />
        {/* Head & Torso */}
        <circle cx="470" cy="161" r="3" />
        <path d="M466 165 H474 L475 174 H465 Z" />
        {/* Raised arm signaling upward */}
        <path d="M466 166 L458 156" />
        <path d="M474 166 L481 171 L478 174" />
        {/* Legs */}
        <path d="M467 174 L466 184 M473 174 L474 184" />

        {/* === WORKER 2 (Mason / Labourer Carrying Material Plank on Left Ground) === */}
        {/* Hardhat */}
        <path d="M132 286 C132 281 140 281 140 286 Z" />
        <path d="M130 286 H142" />
        <circle cx="136" cy="290" r="3.2" />
        {/* Torso & Safety Vest lines */}
        <path d="M131 294 H141 L142 308 H130 Z" />
        <path d="M134 294 V308 M138 294 V308" strokeOpacity="0.6" />
        {/* Arms holding beam/plank across shoulder */}
        <path d="M131 296 L124 292 L129 286" />
        <path d="M141 296 L148 302" />
        <rect x="112" y="282" width="44" height="4" rx="1" transform="rotate(-8 112 282)" />
        {/* Walking Legs */}
        <path d="M133 308 L128 326 M139 308 L145 326" />

        {/* === WORKER 3 (Worker Pushing Wheelbarrow near Center-Left) === */}
        {/* Hardhat */}
        <path d="M236 287 C236 282 244 282 244 287 Z" />
        <path d="M234 287 H246" />
        <circle cx="240" cy="291" r="3.2" />
        {/* Leaning Torso */}
        <path d="M235 295 H244 L245 309 H234 Z" />
        {/* Arms gripping wheelbarrow handles */}
        <path d="M244 297 L258 305" />
        {/* Legs */}
        <path d="M236 309 L232 326 M242 309 L247 326" />
        {/* Wheelbarrow */}
        <path d="M256 304 L286 302 L292 315 H263 L256 304 Z" />
        <path d="M264 315 L262 326" />
        <path d="M284 315 L290 321" />
        <circle cx="292" cy="321" r="5" />
        <circle cx="292" cy="321" r="1.5" />

        {/* === WORKER 4 (Site Foreman with Blueprint Tablet near Center-Right) === */}
        {/* Hardhat */}
        <path d="M352 286 C352 281 360 281 360 286 Z" />
        <path d="M350 286 H362" />
        <circle cx="356" cy="290" r="3.2" />
        {/* Torso */}
        <path d="M351 294 H361 L362 308 H350 Z" />
        {/* Arms holding clipboard/tablet */}
        <path d="M351 297 L344 303 L349 304" />
        <path d="M361 297 L366 303 L358 304" />
        <rect x="342" y="298" width="9" height="12" rx="1" transform="rotate(-12 342 298)" />
        {/* Legs */}
        <path d="M353 308 L351 326 M359 308 L361 326" />

        {/* === CONCRETE MIXER / STACKED SITE MATERIALS (Right Foreground) === */}
        {/* Stacked Pipes / Rebar Bundles */}
        <circle cx="520" cy="320" r="5.5" />
        <circle cx="531" cy="320" r="5.5" />
        <circle cx="525.5" cy="310.5" r="5.5" />
        {/* Construction Safety Barrier / Barricade */}
        <path d="M312 314 H340 M312 321 H340 M316 310 V326 M336 310 V326" />
        {/* Small Site Mixer / Drums (Far Right) */}
        <path d="M565 326 L576 300 L602 295 L612 312 L592 326" />
        <circle cx="574" cy="321" r="5" />
        <path d="M578 304 L596 315" />
        {/* Ground Scaffolding & Debris Details */}
        <rect x="172" y="314" width="32" height="12" rx="1" />
        <path d="M172 320 H204 M188 314 V326" />
      </g>
    </svg>
  );
}

export default function AwardsRecognitionPage() {
  const [activeYear, setActiveYear] = useState<TimelineFilter>("All");
  const [showAll, setShowAll] = useState(false);
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);
  const rowScrollRef = useRef<HTMLDivElement>(null);

  const yearAwards = useMemo(() => {
    if (activeYear === "All") return AWARDS;
    return AWARDS.filter((item) => item.year === activeYear);
  }, [activeYear]);

  const visibleAllAwards = showAll ? AWARDS : AWARDS.slice(0, 8);

  const activeModalList = activeYear === "All" ? visibleAllAwards : yearAwards;
  const activeModalIndex = selectedAward
    ? activeModalList.findIndex((item) => item.id === selectedAward.id)
    : -1;

  useEffect(() => {
    if (rowScrollRef.current) {
      rowScrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  }, [activeYear]);

  useEffect(() => {
    if (!selectedAward) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedAward(null);
      } else if (e.key === "ArrowRight" && activeModalIndex >= 0 && activeModalIndex < activeModalList.length - 1) {
        setSelectedAward(activeModalList[activeModalIndex + 1]);
      } else if (e.key === "ArrowLeft" && activeModalIndex > 0) {
        setSelectedAward(activeModalList[activeModalIndex - 1]);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedAward, activeModalIndex, activeModalList]);

  const scrollRow = (direction: "left" | "right") => {
    if (!rowScrollRef.current) return;
    const delta = direction === "left" ? -340 : 340;
    rowScrollRef.current.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen text-slate-900">
      {/* ========================================================================= */}
      {/* SECTION 1: HERO HEADER                                                    */}
      {/* ========================================================================= */}
      <section className="relative w-full bg-gradient-to-b from-white to-slate-50 pt-10 pb-8 lg:pt-14 lg:pb-10 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">
            <Link href="/" className="hover:text-[#2120EA] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/about-us" className="hover:text-[#2120EA] transition-colors">
              About Us
            </Link>
            <span>/</span>
            <span className="text-[#2120EA]">Awards &amp; Recognitions</span>
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-wider mb-4">
              <Trophy className="w-3.5 h-3.5" />
              <span>National Hall of Fame</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15] mb-5">
              Recognized by the Nation.{" "}
              <span className="text-[#2120EA]">Celebrated for Impact</span>.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              From the Hitachi National Innovation Challenge to NAREDCO and Startup India, our
              mission to empower India&apos;s daily-wage workforce has been honored by leading
              ministries, real estate federations, and technology bodies.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: YEAR TIMELINE + 4x2 GRID / HORIZONTAL ROW BY YEAR              */}
      {/* ========================================================================= */}
      <section className="w-full pt-6 pb-12 sm:pt-8 sm:pb-16 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        {/* Clean Numbered Year Timeline Bar */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-3.5">
            <nav
              aria-label="Achievement Year Timeline"
              className="relative flex items-center gap-2 sm:gap-3 overflow-x-auto py-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {TIMELINE_YEARS.map((year, idx) => {
                const isActive = activeYear === year;
                return (
                  <React.Fragment key={year}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveYear(year);
                        if (year !== "All") setShowAll(false);
                      }}
                      className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold tracking-tight transition-all duration-200 border ${
                        isActive
                          ? "bg-[#2120EA] text-white border-[#2120EA] shadow-md shadow-blue-600/20"
                          : "bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-[#2120EA]"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isActive ? "bg-emerald-300" : "bg-slate-300"
                        }`}
                      />
                      <span className="tabular-nums">{year}</span>
                    </button>
                    {idx < TIMELINE_YEARS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden sm:block w-4 h-[1px] bg-slate-300 shrink-0"
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </nav>

            {/* Horizontal Row Navigation Arrows (shown when a specific year is active) */}
            {activeYear !== "All" && yearAwards.length > 0 && (
              <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => scrollRow("left")}
                  aria-label={`Scroll ${activeYear} awards left`}
                  className="p-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#2120EA] hover:text-[#2120EA] transition-colors shadow-xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRow("right")}
                  aria-label={`Scroll ${activeYear} awards right`}
                  className="p-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#2120EA] hover:text-[#2120EA] transition-colors shadow-xs"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* All Tab -> 4x2 Grid with Bottom "View All" Button */}
        {activeYear === "All" ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {visibleAllAwards.map((award) => (
                <AwardCard
                  key={award.id}
                  award={award}
                  onInspect={(item) => setSelectedAward(item)}
                />
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white hover:bg-[#2120EA] text-slate-900 hover:text-white border border-slate-300 hover:border-[#2120EA] text-sm font-bold shadow-xs transition-all duration-200"
              >
                <span>{showAll ? "Show Featured 8" : "View All"}</span>
                {showAll ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>
          </>
        ) : yearAwards.length > 0 ? (
          /* Specific Year Tab -> Single Linear Horizontal Scrolling Row */
          <div
            ref={rowScrollRef}
            className="flex flex-nowrap items-stretch gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
          >
            {yearAwards.map((award) => (
              <AwardCard
                key={award.id}
                award={award}
                onInspect={(item) => setSelectedAward(item)}
                className="w-[290px] sm:w-[320px] shrink-0 snap-start"
              />
            ))}
          </div>
        ) : (
          /* Future / Empty Year Archive State (2025 / 2026 until items added) */
          <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-10 text-center">
            <p className="text-base font-bold text-slate-800 mb-1">
              {activeYear} Honors Archive
            </p>
            <p className="text-sm text-slate-500 mb-5">
              Citations and felicitation records for {activeYear} are being cataloged here.
            </p>
            <button
              type="button"
              onClick={() => setActiveYear("All")}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#2120EA] text-white text-xs font-bold font-heading hover:bg-[#1A1ABB] transition-colors"
            >
              <span>Return to All Years</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: COBALT CTA BANNER WITH MONOLINE CONSTRUCTION SITE LINE ART     */}
      {/* ========================================================================= */}
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#2120EA] via-[#1A1ABB] to-[#14138C] text-white py-16 sm:py-20 lg:py-24">
        {/* Bottom-Right Custom Monoline Construction Site, Crane & Labourers Line Art */}
        <ConstructionSiteMonolineArt />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.2] text-white">
            Made in India.
            <br />
            Built for Bharat&apos;s Workforce.
          </h2>

          {/* Short Horizontal Accent Rule */}
          <div className="w-8 h-[3px] bg-[#00CA98] mx-auto mt-5 mb-12 rounded-full" />

          {/* 5-Metric Row with Subtle Vertical Hairline Dividers */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-8 lg:gap-y-0 lg:divide-x lg:divide-white/25 max-w-5xl mx-auto mb-12">
            {IMPACT_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`px-4 flex flex-col items-center justify-center ${
                  idx === IMPACT_METRICS.length - 1 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <div className="text-3xl sm:text-4xl lg:text-[42px] font-semibold font-heading tracking-tight text-white tabular-nums leading-none">
                  {metric.value}
                </div>
                <div className="mt-2.5 text-xs sm:text-sm text-blue-100/90 font-normal">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Centered Outlined CTA Button */}
          <div>
            <Link
              href="/about-us"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-[3px] border border-white/55 hover:border-white hover:bg-white/10 text-white text-xs sm:text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-200"
            >
              <span>More About DLC</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* MODAL LIGHTBOX FOR CERTIFICATES                                           */}
      {/* ========================================================================= */}
      {selectedAward && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedAward(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <div className="min-w-0 pr-4">
                <p className="text-[11px] font-bold text-[#2120EA] uppercase tracking-wider">
                  {selectedAward.year} &middot; {selectedAward.org}
                </p>
                <h4 className="text-sm font-bold text-slate-900 truncate">
                  {selectedAward.title}
                </h4>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  aria-label="Previous certificate"
                  disabled={activeModalIndex <= 0}
                  onClick={() =>
                    activeModalIndex > 0 && setSelectedAward(activeModalList[activeModalIndex - 1])
                  }
                  className="p-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next certificate"
                  disabled={activeModalIndex < 0 || activeModalIndex >= activeModalList.length - 1}
                  onClick={() =>
                    activeModalIndex >= 0 &&
                    activeModalIndex < activeModalList.length - 1 &&
                    setSelectedAward(activeModalList[activeModalIndex + 1])
                  }
                  className="p-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Close certificate preview"
                  onClick={() => setSelectedAward(null)}
                  className="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 ml-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="relative w-full h-[360px] sm:h-[460px] bg-slate-900">
              <Image
                src={selectedAward.image}
                alt={selectedAward.title}
                fill
                className="object-contain p-2"
              />
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* NAVIGATION FOOTER                                                         */}
      {/* ========================================================================= */}
      <section className="w-full py-10 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/about-us/footprint"
            className="text-xs sm:text-sm font-bold text-slate-600 hover:text-[#2120EA] transition-colors"
          >
            &larr; Previous: Our Footprint
          </Link>

          <Link
            href="/media-coverage"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#2120EA] hover:underline"
          >
            <span>Next: Media Coverage</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
