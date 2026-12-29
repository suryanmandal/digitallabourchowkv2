"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Quote,
  Star,
  CheckCircle2,
  TrendingUp,
  Users,
  HardHat,
  Building2,
  MapPin,
  Download,
  QrCode,
  Smartphone,
  ArrowRight,
  HelpCircle,
  ChevronDown,
  Award,
  PhoneCall,
  ArrowUpRight,
  Calculator,
  Play,
  X,
  Shield,
  Plus,
  Minus,
} from "lucide-react";

// SECTION 5: HOW IT WORKS (Dual-Persona Interactive Stepper: Worker vs Contractor)
// =============================================================================
interface StepItem {
  number: string;
  title: string;
  subtitle: string;
  points: string[];
  mockupTitle: string;
  mockupSubtitle: string;
  mockupBadge: string;
}

const WORKER_STEPS: StepItem[] = [
  {
    number: "01",
    title: "1-Minute Mobile Registration",
    subtitle: "Install the app, enter your phone number, and select your primary construction trade.",
    points: [
      "Available in 10+ regional Indian languages",
      "Choose your trade: Rajmistri, Carpenter, Painter, etc.",
      "Zero registration or agent fees",
    ],
    mockupTitle: "Craftsman Registration",
    mockupSubtitle: "Select trade & language",
    mockupBadge: "Instant Mobile OTP",
  },
  {
    number: "02",
    title: "Zero-Cost Aadhaar KYC",
    subtitle: "Complete instant Aadhaar verification directly from your phone to earn your verified badge.",
    points: [
      "100% government-backed Aadhaar KYC",
      "Free Digital Skill Card issued instantly",
      "Build your site rating & contractor trust",
    ],
    mockupTitle: "Digital Skill Card",
    mockupSubtitle: "100% Aadhaar KYC Verified",
    mockupBadge: "Verified Craftsman",
  },
  {
    number: "03",
    title: "Direct Work, Wages & Insurance",
    subtitle: "Receive daily job alerts, get paid directly into your bank account, and enjoy free accident insurance.",
    points: [
      "0% middleman commission on daily earnings",
      "Direct bank transfer (DBT) with wage slip",
      "₹5,00,000 Suraksha accident cover included",
    ],
    mockupTitle: "Daily Wage Transfer",
    mockupSubtitle: "₹5L Suraksha Cover Active",
    mockupBadge: "0% Commission",
  },
];

const CONTRACTOR_STEPS: StepItem[] = [
  {
    number: "01",
    title: "Post Site Requirement",
    subtitle: "Specify required trades, headcount (2 to 100+), job site location, and reporting date in under 60 seconds.",
    points: [
      "Mason, bar benders, carpenters & helpers",
      "Specify daily rate or project contract",
      "Multi-site support across 6,000+ cities",
    ],
    mockupTitle: "Post Site Requirement",
    mockupSubtitle: "Urgent site deployment",
    mockupBadge: "2-Minute Setup",
  },
  {
    number: "02",
    title: "2-Hour Algorithmic Match",
    subtitle: "DLC's proprietary matching system assigns KYC-verified, skill-graded tradesmen ready for dispatch.",
    points: [
      "2-hour matching SLA across India",
      "Pre-screened tradesmen with verified past ratings",
      "Replaces chaotic physical chowk visits",
    ],
    mockupTitle: "Workforce Dispatched",
    mockupSubtitle: "Tradesmen arriving on site",
    mockupBadge: "2-Hour SLA Match",
  },
  {
    number: "03",
    title: "Biometric Attendance & Compliance",
    subtitle: "Track digital attendance, manage daily muster rolls, and receive 100% compliant GST, PF & ESIC invoices.",
    points: [
      "Mobile biometric & selfie attendance",
      "Full statutory compliance: PF, ESIC & GST bills",
      "Dedicated Enterprise Account Manager",
    ],
    mockupTitle: "Muster Roll & GST",
    mockupSubtitle: "Full statutory compliance",
    mockupBadge: "100% GST & PF/ESIC",
  },
];

const ENTERPRISE_STEPS: StepItem[] = [
  {
    number: "01",
    title: "Multi-Site Bulk Requisition",
    subtitle: "Submit project workforce needs (50 to 500+ crews) across multiple sites, EPC packages, or commercial infra phases.",
    points: [
      "Custom trade matrices: bar benders, shuttering, scaffolding & ITI techs",
      "PAN-India deployment across 6,000+ pin codes",
      "Dedicated Enterprise Account Manager & custom SLA",
    ],
    mockupTitle: "Enterprise Bulk Requisition",
    mockupSubtitle: "Multi-site package sourcing",
    mockupBadge: "50-500+ Manpower SLA",
  },
  {
    number: "02",
    title: "Rigorous Screening & Deployment SLA",
    subtitle: "AI matching deploys skill-graded, Aadhaar-verified workers with completed site safety and compliance checks.",
    points: [
      "24-48 hour rapid bulk site mobilization SLA",
      "100% Aadhaar KYC, medical fitness & background verification",
      "Skill-tested batches with past contractor ratings",
    ],
    mockupTitle: "Enterprise Mobilization",
    mockupSubtitle: "Verified workforce on site",
    mockupBadge: "24-48h Rapid Dispatch",
  },
  {
    number: "03",
    title: "Centralized ERP & 100% Statutory Compliance",
    subtitle: "Monitor real-time site muster rolls, biometric check-ins, and receive unified GST, PF, ESIC & BOCW audits.",
    points: [
      "Real-time facial/biometric muster roll dashboard",
      "Zero-liability compliance: PF, ESIC, BOCW & GST billing",
      "ERP integration with SAP, Oracle, and site management software",
    ],
    mockupTitle: "ERP & Statutory Compliance",
    mockupSubtitle: "Audit-ready muster roll & GST",
    mockupBadge: "100% BOCW & Statutory Compliant",
  },
];

export function HowItWorksSection() {
  const [activeTab, setActiveTab] = useState<"worker" | "contractor" | "enterprise">("worker");
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  // Proportionally fit the 3-phone desktop blueprint inside mobile viewports in a single view
  const blueprintOuterRef = useRef<HTMLDivElement>(null);
  const blueprintInnerRef = useRef<HTMLDivElement>(null);
  const [isMobileScale, setIsMobileScale] = useState(false);
  const [mobileScale, setMobileScale] = useState(1);
  const [scaledHeight, setScaledHeight] = useState<number | null>(null);

  useEffect(() => {
    const updateScale = () => {
      const outer = blueprintOuterRef.current;
      const inner = blueprintInnerRef.current;
      if (!outer || !inner) return;

      if (window.innerWidth < 640) {
        const targetDesktopWidth = 740;
        const availableWidth = outer.clientWidth;
        const nextScale = Math.min(1, availableWidth / targetDesktopWidth);
        setIsMobileScale(true);
        setMobileScale(nextScale);
        setScaledHeight(Math.ceil(inner.offsetHeight * nextScale));
      } else {
        setIsMobileScale(false);
        setMobileScale(1);
        setScaledHeight(null);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    if (blueprintOuterRef.current) observer.observe(blueprintOuterRef.current);
    if (blueprintInnerRef.current) observer.observe(blueprintInnerRef.current);
    window.addEventListener("resize", updateScale);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateScale);
    };
  }, [activeTab]);

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVideoModalOpen(false);
    };
    if (videoModalOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [videoModalOpen]);

  return (
    <section className="cv-auto w-full bg-[#FAFAFC] pt-6 sm:pt-10 pb-12 sm:pb-16 border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#2120EA] text-xs sm:text-[13px] font-bold uppercase tracking-wider shadow-sm mb-3.5">
            <Sparkles className="w-3.5 h-3.5 text-[#2120EA]" />
            <span>HOW IT WORKS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            How Digital Labour Chowk Works
          </h2>
          <p className="mt-3.5 text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed font-normal">
            Whether you are a skilled craftsman seeking daily direct wages, a site contractor mobilizing 20+ verified tradesmen, or an enterprise executing national infrastructure packages — get started in 3 simple steps.
          </p>

          {/* Persona Switcher Tabs - Tri-Persona: WORKER, CONTRACTOR, ENTERPRISE */}
          <div className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center bg-white p-1.5 rounded-2xl border border-slate-200/90 shadow-sm mt-8 gap-1 max-w-full">
            <button
              onClick={() => setActiveTab("worker")}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-extrabold tracking-wide transition-all ${
                activeTab === "worker"
                  ? "bg-[#2120EA] text-white shadow-md shadow-blue-600/25"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>For Workers & Craftsmen</span>
            </button>

            <button
              onClick={() => setActiveTab("contractor")}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-extrabold tracking-wide transition-all ${
                activeTab === "contractor"
                  ? "bg-[#D4A017] text-white shadow-md shadow-amber-600/25"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <HardHat className="w-4 h-4" />
              <span>For Contractors & Builders</span>
            </button>

            <button
              onClick={() => setActiveTab("enterprise")}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-extrabold tracking-wide transition-all ${
                activeTab === "enterprise"
                  ? "bg-[#0F172A] text-white shadow-md shadow-slate-900/25"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>For Enterprise & EPC</span>
            </button>
          </div>
        </div>

        {/* 2-Column Split: Left Blueprint Canvas (3 Mockup Phones) + Right Video Guide Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          
          {/* LEFT CONTAINER (Wide Blueprint Canvas with 3 Connected Phone Mockups) */}
          <div
            className={`lg:col-span-8 min-w-0 rounded-2xl sm:rounded-3xl p-3 sm:p-7 relative overflow-hidden shadow-2xl border transition-all duration-500 flex flex-col justify-between ${
              activeTab === "worker"
                ? "bg-gradient-to-br from-[#2120EA] via-[#0947A8] to-[#062F70] border-blue-400/30"
                : activeTab === "contractor"
                ? "bg-gradient-to-br from-[#1E293B] via-[#0F172A] to-[#080D1A] border-amber-500/30"
                : "bg-gradient-to-br from-[#0B1528] via-[#0A2540] to-[#021024] border-cyan-500/30"
            }`}
          >
            {/* Blueprint Grid Texture Overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />

            {/* Single-View Proportional Desktop Blueprint Container */}
            <div
              ref={blueprintOuterRef}
              className="relative z-10 w-full min-w-0 overflow-visible"
              style={isMobileScale && scaledHeight ? { height: `${scaledHeight}px` } : undefined}
            >
              <div
                ref={blueprintInnerRef}
                className={isMobileScale ? "absolute top-0 left-0 origin-top-left pr-3" : "w-full"}
                style={
                  isMobileScale
                    ? {
                        width: "740px",
                        transform: `scale(${mobileScale})`,
                      }
                    : undefined
                }
              >
                {/* Top Step Progress Header */}
                <div className="relative z-10 flex items-center justify-between gap-3 mb-6 pb-4 border-b border-white/15">
                  <div className="flex items-center gap-3 sm:gap-4 flex-1">
                    {/* Step 1 */}
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-white/20 text-white w-fit border border-white/20">
                        STEP 01
                      </span>
                      <span className="text-xs sm:text-[13px] font-extrabold text-white mt-1">
                        {activeTab === "worker"
                          ? "1-Min Mobile Registration"
                          : activeTab === "contractor"
                          ? "Post Site Requirement"
                          : "Multi-Site Requisition"}
                      </span>
                    </div>

                    <ChevronRight className="w-4 h-4 text-white/40 shrink-0" />

                    {/* Step 2 */}
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-white/20 text-white w-fit border border-white/20">
                        STEP 02
                      </span>
                      <span className="text-xs sm:text-[13px] font-extrabold text-white mt-1">
                        {activeTab === "worker"
                          ? "Zero-Cost Aadhaar KYC"
                          : activeTab === "contractor"
                          ? "2-Hour Algorithmic Match"
                          : "24-48h Deployment SLA"}
                      </span>
                    </div>

                    <ChevronRight className="w-4 h-4 text-white/40 shrink-0" />

                    {/* Step 3 */}
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-white/20 text-white w-fit border border-white/20">
                        STEP 03
                      </span>
                      <span className="text-xs sm:text-[13px] font-extrabold text-white mt-1">
                        {activeTab === "worker"
                          ? "Work, Wages & Benefits"
                          : activeTab === "contractor"
                          ? "Site Attendance & GST"
                          : "ERP Muster Roll & Compliance"}
                      </span>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="inline-flex items-center gap-1.5 text-[10.5px] font-bold text-emerald-300 bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 rounded-full shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>
                      {activeTab === "worker"
                        ? "Instant Verification"
                        : activeTab === "contractor"
                        ? "2-Hour SLA Active"
                        : "PAN-India Bulk SLA"}
                    </span>
                  </div>
                </div>

                {/* THREE PHONE MOCKUPS (Always Side by Side in 3 Columns like Desktop) */}
                <div className="grid grid-cols-3 gap-3.5 relative z-10 items-stretch">
              
              {/* ==================== PHONE 1 ==================== */}
              <div className="relative bg-slate-950 rounded-[2.2rem] p-2.5 border-2 border-slate-700/80 shadow-2xl flex flex-col justify-between overflow-hidden min-h-[460px]">
                {/* Dynamic Island Notch */}
                <div className="w-16 h-3 bg-black rounded-full mx-auto mb-2 flex items-center justify-end px-1.5">
                  <div className="w-1 h-1 rounded-full bg-slate-700" />
                </div>

                {/* Inner Screen */}
                <div className="bg-gradient-to-b from-[#FFFDF9] to-[#F5F8FF] rounded-[1.6rem] p-3.5 flex flex-col justify-between h-full text-slate-900 border border-slate-100 shadow-inner">
                  {activeTab === "worker" ? (
                    <>
                      {/* Top Header */}
                      <div className="flex items-center gap-2 pb-2.5 border-b border-slate-100">
                        <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 overflow-hidden relative shrink-0">
                          <Image src="/images/popular-searches/mason-rajmistri.webp" alt="Worker profile" fill sizes="32px" className="object-cover" />
                        </div>
                        <div>
                          <div className="text-[11px] font-black text-[#2120EA] leading-tight">DIGITAL LABOUR CHOWK</div>
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-orange-100 text-[#E65100]">
                            WORKER REGISTRATION
                          </span>
                        </div>
                      </div>

                      {/* Inputs */}
                      <div className="my-auto space-y-3 py-2">
                        <div>
                          <label className="text-[10px] font-bold text-slate-600 block mb-1">
                            Mobile Number
                          </label>
                          <div className="px-2.5 py-2 rounded-lg bg-white border border-slate-300 text-xs font-bold text-slate-800 flex items-center gap-1.5 shadow-xs">
                            <span>🇮🇳 +91 98765 43210</span>
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between text-[10px] text-slate-600 mb-1">
                            <span className="font-bold">Enter 4-Digit OTP</span>
                            <span className="text-orange-600 font-semibold">Resend in 24s</span>
                          </div>
                          <div className="grid grid-cols-4 gap-1.5 text-center">
                            {["5", "9", "2", "8"].map((digit, i) => (
                              <div
                                key={i}
                                className="h-9 rounded-lg bg-white border-2 border-orange-400 font-black text-sm flex items-center justify-center text-slate-900 shadow-xs"
                              >
                                {digit}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Action & Subtext */}
                      <div className="pt-2 text-center">
                        <button className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-[11px] uppercase tracking-wider shadow-md shadow-orange-500/25 flex items-center justify-center gap-1.5">
                          <span>Verify & Continue</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                        <div className="text-[9.5px] font-bold text-slate-400 mt-2">
                          100% Free for Workers
                        </div>
                      </div>
                    </>
                  ) : activeTab === "contractor" ? (
                    <>
                      {/* Contractor Phone 1: Post Requirement */}
                      <div className="flex items-center gap-2 pb-2.5 border-b border-slate-100">
                        <div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-[#B45309] shrink-0">
                          <HardHat className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[11px] font-black text-slate-900 leading-tight">DIGITAL LABOUR CHOWK</div>
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-100 text-[#B45309]">
                            POST SITE REQUIREMENT
                          </span>
                        </div>
                      </div>

                      <div className="my-auto space-y-2.5 py-2">
                        <div>
                          <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Required Trades</label>
                          <div className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold text-slate-800 shadow-xs">
                            Mason & Bar Benders
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Headcount Needed</label>
                          <div className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold text-[#2120EA] shadow-xs">
                            15 Verified Craftsmen
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Site Location</label>
                          <div className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-[11px] font-bold text-slate-700 shadow-xs">
                            Sector 62, Noida Project
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 text-center">
                        <button className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-[#D4A017] text-white font-extrabold text-[11px] uppercase tracking-wider shadow-md shadow-amber-500/25 flex items-center justify-center gap-1.5">
                          <span>Post Requirement</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                        <div className="text-[9.5px] font-bold text-slate-400 mt-2">
                          2-Hour Matching SLA Guaranteed
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Enterprise Phone 1: Multi-Site Bulk Requisition */}
                      <div className="flex items-center gap-2 pb-2.5 border-b border-slate-100">
                        <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs">
                          <Building2 className="w-4 h-4 text-cyan-400" />
                        </div>
                        <div>
                          <div className="text-[11px] font-black text-slate-900 leading-tight">DIGITAL LABOUR CHOWK</div>
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-slate-100 text-slate-800">
                            ENTERPRISE REQUISITION
                          </span>
                        </div>
                      </div>

                      <div className="my-auto space-y-2.5 py-2">
                        <div>
                          <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Project / Package</label>
                          <div className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold text-slate-900 shadow-xs truncate">
                            Delhi-Mumbai Expwy Pkg-4
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Bulk Headcount Required</label>
                          <div className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold text-[#2120EA] shadow-xs">
                            120 Verified Tradesmen
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Trade Matrix</label>
                          <div className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-[11px] font-bold text-slate-700 shadow-xs truncate">
                            50 Bar Benders • 40 Shuttering • 30 Helpers
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 text-center">
                        <button className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-900 text-white font-extrabold text-[11px] uppercase tracking-wider shadow-md shadow-slate-900/25 flex items-center justify-center gap-1.5">
                          <span>Submit Requisition</span>
                          <ArrowRight className="w-3 h-3 text-cyan-400" />
                        </button>
                        <div className="text-[9.5px] font-bold text-slate-400 mt-2">
                          Dedicated Key Account Manager
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* ==================== PHONE 2 (With 3D Pop-out Card) ==================== */}
              <div className="relative bg-slate-950 rounded-[2.2rem] p-2.5 border-2 border-slate-700/80 shadow-2xl flex flex-col justify-between overflow-visible min-h-[460px]">
                {/* Dynamic Island Notch */}
                <div className="w-16 h-3 bg-black rounded-full mx-auto mb-2 flex items-center justify-end px-1.5">
                  <div className="w-1 h-1 rounded-full bg-slate-700" />
                </div>

                {/* Inner Screen */}
                <div className="bg-gradient-to-b from-[#FFFDF9] to-[#F5F8FF] rounded-[1.6rem] p-3.5 flex flex-col justify-between h-full text-slate-900 border border-slate-100 shadow-inner relative overflow-visible">
                  {activeTab === "worker" ? (
                    <>
                      <div className="text-center pt-2">
                        <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-600 mx-auto flex items-center justify-center mb-1.5 shadow-sm">
                          <Shield className="w-5 h-5" />
                        </div>
                        <h4 className="text-xs font-black text-slate-900">Aadhaar Instant KYC</h4>
                        <span className="inline-block text-[9.5px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full mt-1">
                          ● Verified
                        </span>
                      </div>

                      {/* 3D Pop-Out Aadhaar Card (Overlaying Screen) */}
                      <div className="relative my-auto w-full bg-white rounded-xl p-2.5 shadow-[0_16px_36px_rgba(0,0,0,0.22)] border border-slate-200 z-20">
                        {/* Tri-color stripe */}
                        <div className="h-1.5 w-full bg-gradient-to-r from-orange-500 via-white to-green-600 rounded-full mb-2" />
                        
                        <div className="flex items-center gap-2">
                          <div className="w-11 h-13 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden relative shrink-0">
                            <Image src="/images/popular-searches/mason-rajmistri.webp" alt="Worker photo" fill sizes="44px" className="object-cover" />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="text-[9px] font-black text-slate-800 tracking-wider">AADHAAR KYC</div>
                            <div className="text-[10px] font-mono font-bold text-slate-700 mt-0.5">XXXX XXXX 2222</div>
                            <div className="text-[8px] font-bold text-emerald-600 flex items-center gap-0.5 mt-0.5">
                              <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500" />
                              Identity Verified
                            </div>
                          </div>

                          <div className="w-8 h-8 bg-slate-50 border border-slate-200 rounded p-0.5 shrink-0 flex items-center justify-center">
                            <QrCode className="w-7 h-7 text-slate-800" />
                          </div>
                        </div>

                        {/* Floating Green Check Badge */}
                        <div className="absolute -top-2.5 -right-2 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg border-2 border-white font-bold text-xs">
                          ✓
                        </div>
                      </div>

                      <div className="text-center pb-2">
                        <div className="text-[9.5px] font-semibold text-slate-500">
                          UIDAI Government Authenticated
                        </div>
                      </div>
                    </>
                  ) : activeTab === "contractor" ? (
                    <>
                      {/* Contractor Phone 2: 2-Hour Algorithmic Match */}
                      <div className="text-center pt-2">
                        <div className="w-10 h-10 rounded-2xl bg-amber-100 text-[#B45309] mx-auto flex items-center justify-center mb-1.5 shadow-sm">
                          <Users className="w-5 h-5" />
                        </div>
                        <h4 className="text-xs font-black text-slate-900">2-Hour Algorithmic Match</h4>
                        <span className="inline-block text-[9.5px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full mt-1">
                          ● 15 Craftsmen Assigned
                        </span>
                      </div>

                      {/* 3D Pop-Out Contractor Dispatch Card */}
                      <div className="relative my-auto w-full bg-white rounded-xl p-2.5 shadow-[0_16px_36px_rgba(0,0,0,0.22)] border border-slate-200 z-20">
                        <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                          <span className="text-[9px] font-extrabold text-slate-900">BATCH DISPATCH #408</span>
                          <span className="text-[8.5px] font-bold text-emerald-600">On Time</span>
                        </div>
                        <div className="space-y-1.5 py-2">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-slate-600 font-medium">8 Masons (Aadhaar KYC)</span>
                            <span className="font-bold text-slate-900">₹850/d</span>
                          </div>
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-slate-600 font-medium">7 Bar Benders (Verified)</span>
                            <span className="font-bold text-slate-900">₹850/d</span>
                          </div>
                        </div>
                        <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[9px] text-slate-500">
                          <span>Route: In Transit</span>
                          <span className="font-bold text-blue-600">ETA: 35 Mins</span>
                        </div>
                        <div className="absolute -top-2.5 -right-2 w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-lg border-2 border-white font-bold text-xs">
                          ✓
                        </div>
                      </div>

                      <div className="text-center pb-2">
                        <div className="text-[9.5px] font-semibold text-slate-500">
                          100% Pre-Screened Site Workforce
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Enterprise Phone 2: 24-48h Rapid Bulk Dispatch SLA */}
                      <div className="text-center pt-2">
                        <div className="w-10 h-10 rounded-2xl bg-slate-900 text-cyan-400 mx-auto flex items-center justify-center mb-1.5 shadow-sm">
                          <Users className="w-5 h-5" />
                        </div>
                        <h4 className="text-xs font-black text-slate-900">Rapid Bulk Deployment SLA</h4>
                        <span className="inline-block text-[9.5px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full mt-1">
                          ● 120 / 120 Mobilized
                        </span>
                      </div>

                      {/* 3D Pop-Out Enterprise Dispatch Card */}
                      <div className="relative my-auto w-full bg-white rounded-xl p-2.5 shadow-[0_16px_36px_rgba(0,0,0,0.22)] border border-slate-200 z-20">
                        <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                          <span className="text-[9px] font-extrabold text-slate-900">EPC PACKAGE #992</span>
                          <span className="text-[8.5px] font-bold text-emerald-600">24h SLA Met</span>
                        </div>
                        <div className="space-y-1.5 py-2">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-slate-600 font-medium">50 Bar Benders (Aadhaar KYC)</span>
                            <span className="font-bold text-emerald-600">Verified</span>
                          </div>
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-slate-600 font-medium">40 Shuttering Carpenters</span>
                            <span className="font-bold text-emerald-600">Verified</span>
                          </div>
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-slate-600 font-medium">30 General Helpers</span>
                            <span className="font-bold text-emerald-600">Verified</span>
                          </div>
                        </div>
                        <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[9px] text-slate-500">
                          <span>Deployment: Multi-Site Gate</span>
                          <span className="font-bold text-blue-600">Site Inducted</span>
                        </div>
                        <div className="absolute -top-2.5 -right-2 w-6 h-6 rounded-full bg-slate-900 text-cyan-400 flex items-center justify-center shadow-lg border-2 border-white font-bold text-xs">
                          ✓
                        </div>
                      </div>

                      <div className="text-center pb-2">
                        <div className="text-[9.5px] font-semibold text-slate-500">
                          100% Medical & Safety Induction Verified
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* ==================== PHONE 3 (With Overlapping Cutout & Floating Badges) ==================== */}
              <div className="relative bg-slate-950 rounded-[2.2rem] p-2.5 border-2 border-slate-700/80 shadow-2xl flex flex-col justify-between overflow-visible min-h-[460px]">
                {/* Dynamic Island Notch */}
                <div className="w-16 h-3 bg-black rounded-full mx-auto mb-2 flex items-center justify-end px-1.5">
                  <div className="w-1 h-1 rounded-full bg-slate-700" />
                </div>

                {/* Inner Screen */}
                <div className="bg-gradient-to-b from-[#FFFDF9] to-[#F5F8FF] rounded-[1.6rem] p-3.5 flex flex-col justify-between h-full text-slate-900 border border-slate-100 shadow-inner relative overflow-visible">
                  {activeTab === "worker" ? (
                    <>
                      {/* Job Cards */}
                      <div className="space-y-2 pt-1 relative z-10">
                        <div className="p-2 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                          <div>
                            <div className="text-[11px] font-bold text-slate-900">Mason / Rajmistri</div>
                            <div className="text-[9px] text-slate-500">Sector 62, Noida Site</div>
                          </div>
                          <span className="text-[11px] font-black text-emerald-600">₹850/Day</span>
                        </div>

                        <div className="p-2 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                          <div>
                            <div className="text-[11px] font-bold text-slate-900">Electrician</div>
                            <div className="text-[9px] text-slate-500">Cyber City, Gurgaon</div>
                          </div>
                          <span className="text-[11px] font-black text-emerald-600">₹850/Day</span>
                        </div>

                        <div className="p-2 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                          <div>
                            <div className="text-[11px] font-bold text-slate-900">Bank Direct Pay</div>
                            <div className="text-[9px] text-slate-500">0% Commission Cut</div>
                          </div>
                          <span className="text-[10px] font-extrabold text-[#2120EA]">Active DBT</span>
                        </div>
                      </div>

                      {/* OVERLAPPING CUTOUT OF CRAFTSMAN (Smiling in Vest & Helmet) */}
                      <div className="absolute -bottom-1 -right-5 w-48 h-64 z-20 pointer-events-none select-none">
                        <Image
                          src="/images/craftsman_cutout.png"
                          alt="Verified craftsman with hardhat"
                          fill
                          sizes="192px"
                          className="object-contain object-bottom drop-shadow-xl"
                        />
                      </div>

                      {/* Floating 3D Badges */}
                      <div className="relative z-30 pt-1 space-y-1.5 mt-auto">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold shadow-lg shadow-emerald-600/30">
                          <Shield className="w-3 h-3" />
                          <span>₹5,00,000 cover</span>
                        </div>

                        <div>
                          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-slate-800 border border-slate-200 text-[10px] font-extrabold shadow-md">
                            <span>💸 0% commission</span>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : activeTab === "contractor" ? (
                    <>
                      {/* Contractor Phone 3: Attendance & GST */}
                      <div className="space-y-2 pt-1 relative z-10">
                        <div className="p-2 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                          <div>
                            <div className="text-[11px] font-bold text-slate-900">Site Attendance</div>
                            <div className="text-[9px] text-slate-500">Biometric Check-in</div>
                          </div>
                          <span className="text-[11px] font-black text-emerald-600">15 / 15 Present</span>
                        </div>

                        <div className="p-2 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                          <div>
                            <div className="text-[11px] font-bold text-slate-900">GST Invoice</div>
                            <div className="text-[9px] text-slate-500">Full Statutory Billing</div>
                          </div>
                          <span className="text-[10px] font-extrabold text-[#D4A017]">Download PDF</span>
                        </div>

                        <div className="p-2 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                          <div>
                            <div className="text-[11px] font-bold text-slate-900">PF & ESIC Status</div>
                            <div className="text-[9px] text-slate-500">100% BOCW Compliant</div>
                          </div>
                          <span className="text-[10px] font-extrabold text-emerald-600">Compliant</span>
                        </div>
                      </div>

                      {/* OVERLAPPING CUTOUT OF CONTRACTOR / LEAD */}
                      <div className="absolute -bottom-2 -right-4 w-44 h-56 z-20 pointer-events-none select-none">
                        <Image
                          src="/images/ecosystem/contractor-builder.webp"
                          alt="Contractor project lead"
                          fill
                          sizes="176px"
                          className="object-contain object-bottom drop-shadow-xl"
                        />
                      </div>

                      {/* Floating 3D Badges */}
                      <div className="relative z-30 pt-1 space-y-1.5 mt-auto">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#D4A017] text-white text-[10px] font-extrabold shadow-lg shadow-amber-600/30">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>100% GST & PF/ESIC</span>
                        </div>

                        <div>
                          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-slate-800 border border-slate-200 text-[10px] font-extrabold shadow-md">
                            <span>⏱️ 2-Hour SLA Match</span>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Enterprise Phone 3: ERP Muster Roll & 100% Statutory Compliance */}
                      <div className="space-y-2 pt-1 relative z-10">
                        <div className="p-2 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                          <div>
                            <div className="text-[11px] font-bold text-slate-900">Biometric Muster Roll</div>
                            <div className="text-[9px] text-slate-500">Facial AI Check-in</div>
                          </div>
                          <span className="text-[11px] font-black text-emerald-600">120/120 Present</span>
                        </div>

                        <div className="p-2 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                          <div>
                            <div className="text-[11px] font-bold text-slate-900">ERP Data Sync</div>
                            <div className="text-[9px] text-slate-500">SAP & Oracle Ready</div>
                          </div>
                          <span className="text-[10px] font-extrabold text-[#2120EA]">Live Connected</span>
                        </div>

                        <div className="p-2 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                          <div>
                            <div className="text-[11px] font-bold text-slate-900">Statutory BOCW & PF/ESIC</div>
                            <div className="text-[9px] text-slate-500">Zero-Liability GST Audit</div>
                          </div>
                          <span className="text-[10px] font-extrabold text-emerald-600">100% Compliant</span>
                        </div>
                      </div>

                      {/* OVERLAPPING CUTOUT OF ENTERPRISE / EPC LEAD */}
                      <div className="absolute -bottom-2 -right-4 w-44 h-56 z-20 pointer-events-none select-none">
                        <Image
                          src="/images/ecosystem/enterprise-epc.webp"
                          alt="Enterprise EPC project manager"
                          fill
                          sizes="176px"
                          className="object-contain object-bottom drop-shadow-xl"
                        />
                      </div>

                      {/* Floating 3D Badges */}
                      <div className="relative z-30 pt-1 space-y-1.5 mt-auto">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 text-white text-[10px] font-extrabold shadow-lg shadow-slate-900/30 border border-slate-700">
                          <Shield className="w-3 h-3 text-cyan-400" />
                          <span>100% BOCW, PF & ESIC</span>
                        </div>

                        <div>
                          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-slate-800 border border-slate-200 text-[10px] font-extrabold shadow-md">
                            <span>⚡ 24-48h Bulk SLA</span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

                </div>
              </div>
            </div>
          </div>

          {/* RIGHT CONTAINER: Vertical Video Guide Card (Exact Match to Mockup) */}
          <div className="lg:col-span-4 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between p-5 sm:p-7 min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] relative border border-slate-800 group">
            {/* Background Construction Image */}
            <Image
              src="/images/hero/construction_crew.jpg"
              alt="Construction site workers and supervisor"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover brightness-50 group-hover:scale-105 transition-transform duration-700"
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60 pointer-events-none" />

            {/* Top Badges */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-white text-[11px] font-extrabold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span>
                  {activeTab === "worker"
                    ? "VIDEO GUIDE"
                    : activeTab === "contractor"
                    ? "CONTRACTOR GUIDE"
                    : "ENTERPRISE GUIDE"}
                </span>
              </span>

              <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white text-[11px] font-mono font-bold">
                {activeTab === "worker" ? "1:02 MIN" : activeTab === "contractor" ? "1:15 MIN" : "1:30 MIN"}
              </span>
            </div>

            {/* Center: Glowing Red Play Button & Title */}
            <div className="relative z-10 text-center my-auto py-8">
              <button
                onClick={() => setVideoModalOpen(true)}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center shadow-[0_0_40px_rgba(220,38,38,0.7)] transform group-hover:scale-110 active:scale-95 transition-all mx-auto mb-6 focus:outline-none focus:ring-4 focus:ring-red-400/50"
                aria-label="Play Video Guide"
              >
                <Play className="w-8 h-8 fill-white translate-x-0.5" />
              </button>

              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
                {activeTab === "worker"
                  ? "See How It Works on Site"
                  : activeTab === "contractor"
                  ? "See Site Mobilization in Action"
                  : "See Enterprise Bulk Mobilization"}
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm text-slate-300 max-w-xs mx-auto leading-relaxed">
                {activeTab === "worker"
                  ? "Step-by-step dispatch walkthrough for workers and site supervisors."
                  : activeTab === "contractor"
                  ? "How site engineers deploy 50+ verified tradesmen with biometric attendance."
                  : "How EPCs and developers mobilize 100+ compliant tradesmen with real-time ERP integration."}
              </p>
            </div>

            {/* Bottom Button */}
            <div className="relative z-10">
              <button
                onClick={() => setVideoModalOpen(true)}
                className="w-full py-3.5 px-6 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-xl flex items-center justify-center gap-2 transition-all transform active:scale-98"
              >
                <Play className="w-4 h-4 fill-red-600 text-red-600" />
                <span>Watch 1-Min App Walkthrough</span>
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* INTERACTIVE VIDEO MODAL (Vimeo Documentary Walkthrough) */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden shadow-2xl border border-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setVideoModalOpen(false)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center border border-white/20 transition-all focus:outline-none"
              aria-label="Close video"
            >
              <X className="w-5 h-5" />
            </button>

            {/* 16:9 Video Embed */}
            <div className="relative w-full aspect-video">
              <iframe
                src="https://player.vimeo.com/video/1156756201?autoplay=1"
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title="Digital Labour Chowk Walkthrough Video"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// =============================================================================

export default HowItWorksSection;
