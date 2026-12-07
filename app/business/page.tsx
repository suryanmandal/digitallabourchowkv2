"use client";

import React, { useEffect, useId, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  CheckCircle2,
  ArrowRight,
  Calculator,
  ExternalLink,
} from "lucide-react";

const PORTAL_ORDER_URL = "https://onboarding.digitallabourchowk.com/login";

type SegmentId = "contractor" | "general-contractor" | "builder-developer" | "staffing-agency";

interface BusinessSegment {
  id: SegmentId;
  shortLabel: string;
  roleTag: string;
  title: string;
  tagline: string;
  image: string;
  imageAlt: string;
  points: string[];
  metricBadge: string;
  metricValue: string;
  chartTitle: string;
  bars: { label: string; pct: number; display: string }[];
}

const SEGMENTS: BusinessSegment[] = [
  {
    id: "contractor",
    shortLabel: "Contractors",
    roleTag: "Sub-Contractors & Jamadars",
    title: "On-demand skilled tradesmen without middleman markups.",
    tagline: "Book verified civil, electrical, plumbing, and finishing teams directly in minutes.",
    image: "/images/ecosystem/contractor-builder.webp",
    imageAlt: "Sub-contractor team reviewing work on site",
    points: [
      "15-minute local matching in Tier-1 & Tier-2 hubs",
      "Aadhaar-verified & trade-tested mistri profiles",
      "Zero commission cuts—transparent daily wages",
    ],
    metricBadge: "Avg. Dispatch SLA",
    metricValue: "2 Hrs",
    chartTitle: "Crew Readiness by Trade",
    bars: [
      { label: "Masons", pct: 92, display: "92%" },
      { label: "Helpers", pct: 96, display: "96%" },
      { label: "Electricians", pct: 84, display: "84%" },
      { label: "Plumbers", pct: 81, display: "81%" },
    ],
  },
  {
    id: "general-contractor",
    shortLabel: "General Contractors / EPC",
    roleTag: "EPCs & Turnkey Heads",
    title: "High-volume mobilization with full statutory compliance.",
    tagline: "Deploy 50–500+ tradesmen under audit-ready biometric attendance and PF/ESIC packs.",
    image: "/images/ecosystem/enterprise-epc.webp",
    imageAlt: "Large EPC infrastructure project engineers",
    points: [
      "Geo-fenced biometric muster rolls & shift logs",
      "Automated PF, ESIC, BOCW & GST billing files",
      "Dedicated enterprise desk for bulk ramp-ups",
    ],
    metricBadge: "Compliance Readiness",
    metricValue: "100%",
    chartTitle: "Weekly Shift Attendance Stability",
    bars: [
      { label: "Mon", pct: 97, display: "97%" },
      { label: "Wed", pct: 99, display: "99%" },
      { label: "Fri", pct: 98, display: "98%" },
      { label: "Sat", pct: 95, display: "95%" },
    ],
  },
  {
    id: "builder-developer",
    shortLabel: "Builders & Developers",
    roleTag: "Real Estate & Infra Developers",
    title: "Keep residential & commercial towers on schedule.",
    tagline: "Eliminate idle crane hours with unified multi-site labour allocation visibility.",
    image: "/images/ecosystem/enterprise-epc.webp",
    imageAlt: "Real estate tower construction management",
    points: [
      "Unified procurement control across all sites",
      "Live idle-time reduction & output benchmarks",
      "Pre-verified PPE & site safety orientations",
    ],
    metricBadge: "Schedule Adherence",
    metricValue: "+28%",
    chartTitle: "Site Fulfilment Index",
    bars: [
      { label: "Tower A", pct: 98, display: "98%" },
      { label: "Tower B", pct: 94, display: "94%" },
      { label: "Clubhouse", pct: 91, display: "91%" },
      { label: "MEP Core", pct: 96, display: "96%" },
    ],
  },
  {
    id: "staffing-agency",
    shortLabel: "Staffing Agencies",
    roleTag: "Manpower & Placement Partners",
    title: "Digitize your labour pool and tap enterprise demand.",
    tagline: "Plug your worker roster into pan-India institutional tenders and DBT settlements.",
    image: "/images/ecosystem/worker-tradesman.webp",
    imageAlt: "Verified workforce crew ready for deployment",
    points: [
      "Instant access to pan-India infrastructure contracts",
      "Automated bank DBT wage settlement tracking",
      "Verified digital credentialing for every worker",
    ],
    metricBadge: "DBT Payout Speed",
    metricValue: "T+1 Day",
    chartTitle: "Partner Pool Placement Velocity",
    bars: [
      { label: "NCR", pct: 95, display: "95%" },
      { label: "Mumbai", pct: 89, display: "89%" },
      { label: "Bengaluru", pct: 92, display: "92%" },
      { label: "Patna", pct: 86, display: "86%" },
    ],
  },
];

const CLIENT_LOGOS = [
  { name: "L&T Construction", src: "/images/clients/logos/lnt.svg" },
  { name: "Tata Projects", src: "/images/clients/logos/tata.svg" },
  { name: "Shapoorji Pallonji", src: "/images/clients/logos/shapoorji.svg" },
  { name: "Godrej Properties", src: "/images/clients/logos/godrej.svg" },
  { name: "DLF Limited", src: "/images/clients/logos/dlf.svg" },
  { name: "Adani Infra", src: "/images/clients/logos/adani.svg" },
  { name: "Kalpataru", src: "/images/clients/logos/kalpataru.svg" },
];

const CREW_PROFILES = [
  { id: "helper", label: "Helpers & Loaders", dailyRate: 620 },
  { id: "mason", label: "Skilled Civil Masons", dailyRate: 880 },
  { id: "mep", label: "Electricians & Plumbers", dailyRate: 940 },
  { id: "mixed", label: "Mixed Turnkey Crew", dailyRate: 790 },
] as const;

const DEPLOYMENT_STEPS = [
  {
    step: "01",
    title: "Submit Trade & Headcount",
    caption: "Choose skills, shift count, and jobsite pin code directly inside the order portal.",
    badge: "30 sec setup",
    visualTitle: "Live Crew Spec",
    visualLines: ["Masons × 15", "Helpers × 25", "Noida Sec-62"],
  },
  {
    step: "02",
    title: "Instant Verified Matching",
    caption: "Algorithm dispatches Aadhaar eKYC-checked local tradesmen within a 2-hour SLA.",
    badge: "eKYC Verified",
    visualTitle: "Verification Gate",
    visualLines: ["Aadhaar Check ✓", "Skill Rating 4.8★", "PPE Briefed ✓"],
  },
  {
    step: "03",
    title: "Biometric Muster & DBT",
    caption: "Track daily geo-fenced attendance and download PF/ESIC compliant wage sheets.",
    badge: "100% Audit Ready",
    visualTitle: "Shift Telemetry",
    visualLines: ["40 / 40 Checked In", "PF/ESIC Packed", "Zero Cash Hassle"],
  },
];

/** Masked photo cutout using objectBoundingBox SVG stencil; keeps all text outside the mask. */
function CutoutPhotoMorph({
  src,
  alt,
  maskId,
  className = "",
}: {
  src: string;
  alt: string;
  maskId: string;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <mask id={maskId} maskContentUnits="objectBoundingBox">
            <path
              d="M0.06,0.02 H0.74 C0.80,0.02,0.82,0.10,0.88,0.12 L0.96,0.14 C0.99,0.15,1,0.20,1,0.26 V0.92 C1,0.97,0.96,1,0.90,1 H0.22 C0.16,1,0.14,0.92,0.08,0.90 L0.03,0.88 C0.01,0.87,0,0.82,0,0.76 V0.10 C0,0.05,0.03,0.02,0.06,0.02 Z"
              fill="white"
            />
          </mask>
        </defs>
      </svg>

      <div
        className="relative w-full h-full overflow-hidden bg-slate-900"
        style={{
          WebkitMaskImage: `url(#${maskId})`,
          maskImage: `url(#${maskId})`,
        }}
      >
        <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
      </div>
    </div>
  );
}

export default function BusinessPage() {
  const heroMaskId = useId();
  const segmentMaskId = useId();

  const [activeSegmentId, setActiveSegmentId] = useState<SegmentId>("contractor");
  const [selectedCrew, setSelectedCrew] = useState<(typeof CREW_PROFILES)[number]["id"]>("mixed");
  const [workerCount, setWorkerCount] = useState<number>(40);
  const [durationDays, setDurationDays] = useState<number>(30);
  const [includeCompliancePack, setIncludeCompliancePack] = useState<boolean>(true);

  const activeSegment = useMemo(
    () => SEGMENTS.find((s) => s.id === activeSegmentId) ?? SEGMENTS[0],
    [activeSegmentId]
  );

  // Sync deep links like /business#general-contractor from Navbar/Footer links and tabs
  useEffect(() => {
    const applyHash = (rawHash: string) => {
      const hash = rawHash.replace(/^#/, "") as SegmentId;
      if (SEGMENTS.some((s) => s.id === hash)) {
        setActiveSegmentId(hash);
      }
    };

    const syncFromHash = () => applyHash(window.location.hash);

    // Next.js <Link href="/business#..."> updates history without firing native hashchange.
    const handleDocumentClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const anchor = target?.closest("a[href*='#']") as HTMLAnchorElement | null;
      const href = anchor?.getAttribute("href");
      if (!href) return;
      const hashIndex = href.indexOf("#");
      if (hashIndex >= 0) {
        applyHash(href.slice(hashIndex + 1));
        window.setTimeout(syncFromHash, 0);
        window.setTimeout(syncFromHash, 120);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);
    document.addEventListener("click", handleDocumentClick);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
      document.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  /** Selects a business segment tab and synchronizes the URL fragment cleanly. */
  const selectSegment = (id: SegmentId) => {
    setActiveSegmentId(id);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const estimate = useMemo(() => {
    const crew = CREW_PROFILES.find((c) => c.id === selectedCrew) ?? CREW_PROFILES[3];
    const baseWages = workerCount * crew.dailyRate * durationDays;
    const statutoryOverhead = includeCompliancePack ? Math.round(baseWages * 0.085) : 0;
    const total = baseWages + statutoryOverhead;
    const wageSharePct = total > 0 ? Math.round((baseWages / total) * 100) : 100;
    return {
      crewLabel: crew.label,
      dailyRate: crew.dailyRate,
      baseWages,
      statutoryOverhead,
      total,
      wageSharePct,
    };
  }, [selectedCrew, workerCount, durationDays, includeCompliancePack]);

  const formatINR = (val: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <div className="w-full bg-white text-slate-900">
      {/* ========================================================================= */}
      {/* CHAPTER 1: EDITORIAL SPLIT HERO (DIRECT CONVERSION & CUTOUT MORPH FRAME)  */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden bg-[#070B14] text-white py-16 sm:py-20 lg:py-24">
        {/* Subtle blueprint grid backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] [background-size:48px_48px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Direct Conversion Messaging */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold tracking-wider uppercase text-blue-200 mb-6">
              <Building2 className="w-3.5 h-3.5 text-amber-400" />
              <span>DLC for Business &amp; Enterprise</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-black tracking-tight leading-[1.08] mb-5">
              Verified construction crews,{" "}
              <span className="text-blue-400">deployed in 2 hours.</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
              Digital manpower dispatch, biometric muster rolls, and compliant wage settlements for
              contractors, EPCs, and developers across India.
            </p>

            {/* Primary Order CTA -> Direct Onboarding Portal */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href={PORTAL_ORDER_URL}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#2120EA] hover:bg-[#1A1ABB] text-white font-heading font-bold text-sm sm:text-base shadow-lg shadow-[#2120EA]/25 transition-all"
              >
                <span>Place Worker Order</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#estimator-pricing"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-heading font-semibold text-sm sm:text-base transition-colors"
              >
                <Calculator className="w-4 h-4 text-[#FFBB3D]" />
                <span>Quick Cost Estimate</span>
              </a>
            </div>

            {/* Compact Telemetry Row */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10 max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white tabular-nums">2 Hrs</div>
                <div className="text-xs text-slate-400 mt-0.5">Dispatch SLA</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white tabular-nums">850+</div>
                <div className="text-xs text-slate-400 mt-0.5">Active Builders</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400 tabular-nums">
                  100%
                </div>
                <div className="text-xs text-slate-400 mt-0.5">eKYC &amp; PF Ready</div>
              </div>
            </div>
          </div>

          {/* Right Column — Cutout Morph Photo + Floating Order Dispatch Frame */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-[380px] sm:h-[440px] w-full">
              {/* Background Shaped Photo Cutout */}
              <CutoutPhotoMorph
                src="/images/ecosystem/enterprise-epc.webp"
                alt="Verified enterprise infrastructure engineers and crew"
                maskId={heroMaskId}
                className="w-[88%] h-[320px] sm:h-[370px] ml-auto shadow-2xl"
              />

              {/* Floating Live Dispatch Card Frame (Bottom-Left Overlap) */}
              <div className="absolute bottom-0 left-0 w-[86%] sm:w-[360px] bg-white text-slate-900 rounded-2xl p-5 shadow-2xl border border-slate-200/90">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#2120EA]">
                      Live Order Queue
                    </span>
                    <h3 className="text-sm font-black text-slate-900">Delhi NCR · Commercial EPC</h3>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Matched
                  </span>
                </div>

                {/* Mini Velocity SVG Sparkline inside frame */}
                <div className="flex items-center justify-between gap-4 mb-3">
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2 font-semibold text-slate-800">
                      <span className="w-2 h-2 rounded-full bg-[#2120EA]" />
                      <span>25 Civil Masons &middot; 15 Helpers</span>
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Biometric Muster + ESIC Linked
                    </div>
                  </div>
                  <svg viewBox="0 0 88 32" className="w-20 h-8 shrink-0" aria-hidden="true">
                    <path
                      d="M2 28 C16 26, 22 18, 36 19 C48 20, 56 8, 70 9 L86 4"
                      fill="none"
                      stroke="#2120EA"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="86" cy="4" r="3" fill="#10B981" />
                  </svg>
                </div>

                <a
                  href={PORTAL_ORDER_URL}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-[#2120EA] text-white text-xs font-bold flex items-center justify-between transition-colors"
                >
                  <span>Open Order Dashboard</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* CHAPTER 2: ENTERPRISE PROOF STRIP & PERFORMANCE CHARTS                    */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          {/* Client Logo Bar */}
          <div className="mb-14">
            <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
              Trusted by India&apos;s Leading Infrastructure &amp; EPC Teams
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-6 items-center justify-items-center">
              {CLIENT_LOGOS.map((logo) => (
                <div
                  key={logo.name}
                  className="relative h-9 w-24 sm:w-28 grayscale opacity-65 hover:grayscale-0 hover:opacity-100 transition-all"
                >
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    fill
                    className="object-contain"
                    sizes="112px"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-black tracking-widest uppercase text-[#2120EA]">
                Site Operational Benchmarks
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 mt-1">
                Measured workforce efficiency.
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-sm">
              Real telemetry across 20,000+ active contractor deployments nationwide.
            </p>
          </div>

          {/* 3 Clean Visual Data Chart Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Chart 1: Mobilization Turnaround Comparison Area Graph */}
            <div className="bg-slate-50 rounded-2xl p-6 sm:p-7 border border-slate-200/90 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Mobilization Speed
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                    94% Faster
                  </span>
                </div>
                <div className="text-2xl font-black text-slate-900 mb-1">2 Hours vs. 5 Days</div>
                <p className="text-xs text-slate-500 mb-6">
                  Traditional chowk hiring delay vs. DLC instant crew dispatch
                </p>
              </div>

              <svg viewBox="0 0 300 120" className="w-full h-32" aria-label="Mobilization turnaround comparison chart">
                {/* Horizontal subtle grid lines */}
                <line x1="0" y1="25" x2="300" y2="25" stroke="#e2e8f0" strokeDasharray="3 3" />
                <line x1="0" y1="60" x2="300" y2="60" stroke="#e2e8f0" strokeDasharray="3 3" />
                <line x1="0" y1="95" x2="300" y2="95" stroke="#cbd5e1" />
                {/* Traditional Slow Curve (Slate) */}
                <path
                  d="M10 92 Q 95 72, 165 44 T 290 18"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                {/* DLC Fast Curve (Blue) */}
                <path
                  d="M10 95 C 40 94, 55 86, 95 85 C 155 84, 215 83, 290 82 L 290 95 L 10 95 Z"
                  fill="#2120EA"
                  fillOpacity="0.12"
                />
                <path
                  d="M10 95 C 40 94, 55 86, 95 85 C 155 84, 215 83, 290 82"
                  fill="none"
                  stroke="#2120EA"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="290" cy="82" r="4" fill="#2120EA" />
                <text x="198" y="15" fontSize="9.5" fill="#64748b" fontWeight="600">
                  Manual (5–7d)
                </text>
                <text x="206" y="75" fontSize="9.5" fill="#2120EA" fontWeight="700">
                  DLC (2 Hrs)
                </text>
              </svg>
            </div>

            {/* Chart 2: Verified Trade Supply Bar Distribution */}
            <div className="bg-slate-50 rounded-2xl p-6 sm:p-7 border border-slate-200/90 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Trade Pool Mix
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#2120EA] text-xs font-bold">
                    3,50,000+ Pool
                  </span>
                </div>
                <div className="text-2xl font-black text-slate-900 mb-1">18+ Core Trades</div>
                <p className="text-xs text-slate-500 mb-5">
                  Pre-verified availability ready across industrial belts
                </p>
              </div>

              <div className="space-y-3">
                {[
                  { name: "Civil Masons & Plasterers", share: "34%", width: "w-[85%]", color: "bg-[#2120EA]" },
                  { name: "Helpers & Shuttering Crew", share: "28%", width: "w-[72%]", color: "bg-blue-500" },
                  { name: "MEP (Electricians / Plumbers)", share: "22%", width: "w-[58%]", color: "bg-indigo-500" },
                  { name: "Welders, Fitters & Painters", share: "16%", width: "w-[44%]", color: "bg-slate-700" },
                ].map((row) => (
                  <div key={row.name}>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>{row.name}</span>
                      <span className="tabular-nums text-slate-900">{row.share}</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                      <div className={`h-full rounded-full ${row.width} ${row.color}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chart 3: Attendance & Statutory Compliance Donut Gauge */}
            <div className="bg-slate-50 rounded-2xl p-6 sm:p-7 border border-slate-200/90 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Reliability &amp; Audit
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-xs font-bold">
                    Zero Cash Risk
                  </span>
                </div>
                <div className="text-2xl font-black text-slate-900 mb-1">98.4% On-Time Check-In</div>
                <p className="text-xs text-slate-500 mb-4">
                  Geo-fenced biometric muster &amp; PF/ESIC verification
                </p>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <svg viewBox="0 0 110 110" className="w-28 h-28 shrink-0" aria-label="98.4% reliability gauge">
                  <circle cx="55" cy="55" r="44" fill="none" stroke="#e2e8f0" strokeWidth="11" />
                  <circle
                    cx="55"
                    cy="55"
                    r="44"
                    fill="none"
                    stroke="#2120EA"
                    strokeWidth="11"
                    strokeLinecap="round"
                    strokeDasharray="276"
                    strokeDashoffset="14"
                    transform="rotate(-90 55 55)"
                  />
                  <text
                    x="55"
                    y="53"
                    textAnchor="middle"
                    fontSize="18"
                    fontWeight="800"
                    fill="#0f172a"
                  >
                    98.4%
                  </text>
                  <text x="55" y="68" textAnchor="middle" fontSize="9" fill="#64748b" fontWeight="600">
                    MUSTER SLA
                  </text>
                </svg>

                <ul className="space-y-2 text-xs font-semibold text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Aadhaar eKYC</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>PF &amp; ESIC Logs</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Direct DBT Wages</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* CHAPTER 3: CATEGORIZED BUSINESS SOLUTIONS (TABBED + ANCHORED WORKBENCH)   */}
      {/* ========================================================================= */}
      <section id="business-solutions" className="py-20 sm:py-24 lg:py-28 bg-slate-50 relative">
        {/* Preserve Navbar / Footer hash deep-link scroll targets without sr-only clipping */}
        <div id="contractor" aria-hidden="true" className="h-0 w-full scroll-mt-28" />
        <div id="general-contractor" aria-hidden="true" className="h-0 w-full scroll-mt-28" />
        <div id="builder-developer" aria-hidden="true" className="h-0 w-full scroll-mt-28" />
        <div id="staffing-agency" aria-hidden="true" className="h-0 w-full scroll-mt-28" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-black tracking-widest uppercase text-[#2120EA]">
              Tailored By Business Role
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 mt-1.5">
              One platform. Every site hierarchy.
            </h2>
          </div>

          {/* Clean Single-Row Tab List (accessible underline + contrast indicator) */}
          <div
            role="tablist"
            aria-label="Business solutions by category"
            className="flex items-center gap-2 sm:gap-4 border-b border-slate-200 overflow-x-auto pb-px mb-10 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {SEGMENTS.map((seg) => {
              const selected = seg.id === activeSegmentId;
              return (
                <button
                  key={seg.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  id={`tab-${seg.id}`}
                  onClick={() => selectSegment(seg.id)}
                  className={`relative shrink-0 px-4 py-3.5 text-sm font-bold transition-colors whitespace-nowrap ${
                    selected
                      ? "text-[#2120EA] after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-[#2120EA]"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {seg.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Active Segment Split Workbench Frame */}
          <div
            role="tabpanel"
            aria-labelledby={`tab-${activeSegment.id}`}
            className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 lg:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-10"
          >
            {/* Left Details — Minimal Copy */}
            <div className="lg:col-span-6">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#2120EA] mb-3">
                {activeSegment.roleTag}
              </span>

              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug mb-3">
                {activeSegment.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7">
                {activeSegment.tagline}
              </p>

              <ul className="space-y-3 mb-8">
                {activeSegment.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm font-medium text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={PORTAL_ORDER_URL}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-[#2120EA] text-white text-sm font-bold transition-colors shadow-xs"
                >
                  <span>Place Order for {activeSegment.shortLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <Link
                  href="/contact"
                  className="text-sm font-bold text-[#2120EA] hover:underline inline-flex items-center gap-1"
                >
                  <span>Request Enterprise SLA</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Visual Cutout Morph + Embedded Segment Telemetry Frame */}
            <div className="lg:col-span-6 relative">
              <div className="relative h-[340px] sm:h-[390px] w-full">
                <CutoutPhotoMorph
                  src={activeSegment.image}
                  alt={activeSegment.imageAlt}
                  maskId={segmentMaskId}
                  className="w-[90%] h-[280px] sm:h-[320px] ml-auto"
                />

                {/* Overlay Floating KPI & Mini Bar Chart Card */}
                <div className="absolute bottom-0 left-0 w-[88%] sm:w-[360px] bg-[#070B14] text-white rounded-2xl p-5 shadow-2xl border border-slate-800">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {activeSegment.chartTitle}
                    </span>
                    <span className="text-xs font-black text-emerald-400">
                      {activeSegment.metricBadge}: {activeSegment.metricValue}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-3 items-end pt-1">
                    {activeSegment.bars.map((bar) => (
                      <div key={bar.label} className="flex flex-col items-center gap-1.5">
                        <span className="text-[10px] font-bold text-blue-300 tabular-nums">
                          {bar.display}
                        </span>
                        <div className="w-full h-16 rounded-md bg-white/10 flex items-end overflow-hidden p-1">
                          <div
                            className="w-full rounded-sm bg-gradient-to-t from-[#2120EA] to-blue-400 transition-all duration-300"
                            style={{ height: `${bar.pct}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-medium text-slate-400 truncate max-w-full">
                          {bar.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Card Quick Overview Strip (Neatly Organized At-a-Glance Matrix) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SEGMENTS.map((seg) => {
              const isSelected = seg.id === activeSegmentId;
              return (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => selectSegment(seg.id)}
                  className={`text-left rounded-2xl p-5 border transition-all flex flex-col justify-between ${
                    isSelected
                      ? "bg-white border-[#2120EA] ring-2 ring-blue-600/15 shadow-sm"
                      : "bg-white/80 hover:bg-white border-slate-200"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#2120EA]">
                        {seg.metricBadge}
                      </span>
                      <span className="text-xs font-black text-slate-900 tabular-nums">
                        {seg.metricValue}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 mb-1">{seg.shortLabel}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2">{seg.roleTag}</p>
                  </div>
                  <span className="mt-4 text-xs font-bold text-[#2120EA] inline-flex items-center gap-1">
                    <span>Inspect Solution</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* CHAPTER 4: STORY PROGRESSION — 3 STEPS TO SITE MOBILIZATION               */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#070B14] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <div>
              <span className="text-xs font-black tracking-widest uppercase text-blue-400">
                Simple Ordering Flow
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight mt-1.5">
                How booking works on the portal.
              </h2>
            </div>
            <a
              href={PORTAL_ORDER_URL}
              className="inline-flex items-center gap-2 text-sm font-bold text-amber-300 hover:text-amber-200 transition-colors shrink-0"
            >
              <span>Go to Ordering Portal</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {DEPLOYMENT_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-2xl font-black text-blue-400 tabular-nums">
                      {item.step}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-bold text-slate-200">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">{item.caption}</p>
                </div>

                {/* Compact Mini UI Frame inside each step */}
                <div className="rounded-xl bg-slate-900/90 border border-white/10 p-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-blue-300 mb-2">
                    {item.visualTitle}
                  </div>
                  <div className="space-y-1.5">
                    {item.visualLines.map((line) => (
                      <div
                        key={line}
                        className="flex items-center justify-between text-xs text-slate-200 bg-white/[0.04] px-2.5 py-1.5 rounded-md"
                      >
                        <span>{line}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* CHAPTER 5: SINGLE SECTION — PRICING TIERS + INTERACTIVE COST ESTIMATOR    */}
      {/* ========================================================================= */}
      <section id="estimator-pricing" className="scroll-mt-24 py-20 sm:py-24 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-black tracking-widest uppercase text-[#2120EA]">
              Transparent Economics
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 mt-1.5">
              Pricing &amp; instant workforce estimator.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left 5 Cols — 3 Compact Engagement Tiers */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              {[
                {
                  tier: "On-Demand Dispatch",
                  price: "0% Worker Cut",
                  summary: "Direct verified hiring for 5–40 daily tradesmen with transparent wages.",
                  cta: "Book On-Demand",
                  highlight: false,
                },
                {
                  tier: "Compliant Project Retainer",
                  price: "Custom / Worker",
                  summary: "Full biometric attendance, PF/ESIC/BOCW filings & GST invoicing for active sites.",
                  cta: "Start Project Order",
                  highlight: true,
                },
                {
                  tier: "Multi-Site EPC Turnkey",
                  price: "Volume SLA",
                  summary: "Dedicated mobilization manager & 24–48 hr pan-India crew scaling (50–500+).",
                  cta: "Open Enterprise Portal",
                  highlight: false,
                },
              ].map((plan) => (
                <div
                  key={plan.tier}
                  className={`rounded-2xl p-6 border transition-all flex flex-col justify-between ${
                    plan.highlight
                      ? "bg-[#070B14] text-white border-slate-900 shadow-lg"
                      : "bg-slate-50 text-slate-900 border-slate-200"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="text-base font-black">{plan.tier}</h3>
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${
                        plan.highlight
                          ? "bg-blue-500/20 text-blue-300"
                          : "bg-white border border-slate-200 text-[#2120EA]"
                      }`}
                    >
                      {plan.price}
                    </span>
                  </div>
                  <p
                    className={`text-xs leading-relaxed mb-4 ${
                      plan.highlight ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {plan.summary}
                  </p>
                  <a
                    href={PORTAL_ORDER_URL}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                      plan.highlight ? "text-amber-300 hover:text-amber-200" : "text-[#2120EA] hover:underline"
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>

            {/* Right 7 Cols — Compact Interactive Crew Cost Estimator Widget */}
            <div className="lg:col-span-7 bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#2120EA]">
                      Interactive Estimator
                    </span>
                    <h3 className="text-xl font-black text-slate-900">
                      Estimate Monthly Deployment Budget
                    </h3>
                  </div>
                  <Link
                    href="/cost-estimator"
                    className="text-xs font-bold text-[#2120EA] hover:underline shrink-0"
                  >
                    Full Sq.Ft. Calculator &rarr;
                  </Link>
                </div>

                {/* Crew Category Pills */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
                  {CREW_PROFILES.map((crew) => {
                    const active = crew.id === selectedCrew;
                    return (
                      <button
                        key={crew.id}
                        type="button"
                        onClick={() => setSelectedCrew(crew.id)}
                        className={`px-3 py-2.5 rounded-xl text-left border transition-all ${
                          active
                            ? "bg-[#2120EA] text-white border-[#2120EA] shadow-xs"
                            : "bg-white text-slate-700 border-slate-200 hover:border-blue-300"
                        }`}
                      >
                        <div className="text-xs font-bold truncate">{crew.label}</div>
                        <div
                          className={`text-[11px] tabular-nums mt-0.5 ${
                            active ? "text-blue-100" : "text-slate-500"
                          }`}
                        >
                          ~₹{crew.dailyRate}/day
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Sliders & Toggle */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-700 mb-2">
                      <span>Crew Headcount</span>
                      <span className="text-[#2120EA] tabular-nums">{workerCount} Workers</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={250}
                      step={5}
                      value={workerCount}
                      onChange={(e) => setWorkerCount(Number(e.target.value))}
                      aria-label="Crew headcount"
                      className="w-full accent-[#2120EA] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-700 mb-2">
                      <span>Deployment Window</span>
                      <span className="text-[#2120EA] tabular-nums">{durationDays} Days</span>
                    </div>
                    <div className="flex gap-2">
                      {[15, 30, 60, 90].map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDurationDays(d)}
                          className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                            durationDays === d
                              ? "bg-slate-900 text-white border-slate-900"
                              : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          {d}d
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <label className="inline-flex items-center gap-2.5 text-xs font-semibold text-slate-700 cursor-pointer mb-6">
                  <input
                    type="checkbox"
                    checked={includeCompliancePack}
                    onChange={(e) => setIncludeCompliancePack(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#2120EA]"
                  />
                  <span>Include Statutory PF, ESIC &amp; Biometric Compliance Pack (~8.5%)</span>
                </label>
              </div>

              {/* Output Breakdown Card + Stacked Ratio Visual */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Indicative Project Estimate ({workerCount} &times; {durationDays}d)
                    </span>
                    <div className="text-2xl sm:text-3xl font-black text-slate-900 tabular-nums">
                      {formatINR(estimate.total)}
                    </div>
                  </div>

                  <a
                    href={PORTAL_ORDER_URL}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#2120EA] hover:bg-[#1A1ABB] text-white font-heading text-xs sm:text-sm font-bold transition-colors shrink-0"
                  >
                    <span>Place Order Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Visual Ratio Bar */}
                <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden flex mb-2.5">
                  <div
                    className="h-full bg-[#2120EA] transition-all duration-300"
                    style={{ width: `${estimate.wageSharePct}%` }}
                  />
                  {includeCompliancePack && (
                    <div
                      className="h-full bg-emerald-500 transition-all duration-300"
                      style={{ width: `${100 - estimate.wageSharePct}%` }}
                    />
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#2120EA]" />
                    Direct Worker Wages: {formatINR(estimate.baseWages)}
                  </span>
                  {includeCompliancePack && (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      Compliance &amp; Muster Admin: {formatINR(estimate.statutoryOverhead)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* CHAPTER 6: FINAL CONVERSION CALLOUT BAND                                  */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#070B14] text-white p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-xl">
            <div className="relative z-10 max-w-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
                Ready for Site Mobilization
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-2 mb-2">
                Deploy verified workers onto your project today.
              </h2>
              <p className="text-sm text-slate-300">
                Log in to the DLC Onboarding Portal to submit headcount requirements and track live
                worker check-ins.
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={PORTAL_ORDER_URL}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#2120EA] hover:bg-[#1A1ABB] text-white font-heading font-bold text-sm shadow-lg transition-colors"
              >
                <span>Go to Order Portal</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-colors"
              >
                Talk to Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
