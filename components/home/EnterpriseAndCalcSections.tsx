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
import { ENTERPRISE_CLIENT_LOGOS, EnterpriseClientLogo } from "./homeData";

export default function EnterpriseAndCalcSections() {
  return (
    <>
      <EnterprisePartnerWall />
      <ContractorSavingsCalculator />
    </>
  );
}

// SECTION 6: ENTERPRISE BUILDER & EPC PARTNER WALL (Dual-Row Infinite Marquee)
// =============================================================================
interface EnterprisePartner {
  id: string;
  name: string;
  category: string;
  location: string;
  image: string;
  logo: string;
  projectHighlight: string;
}

const UPPER_ROW_PARTNERS: EnterprisePartner[] = [
  {
    id: "lnt",
    name: "L&T Construction",
    category: "Heavy Civil & Metro",
    location: "Pan-India",
    image: "/images/clients/lnt-metro.jpg",
    logo: "/images/clients/logos/lnt.svg",
    projectHighlight: "Metro Viaducts & Expressways",
  },
  {
    id: "godrej",
    name: "Godrej Construction",
    category: "Commercial & Residential",
    location: "Mumbai & NCR",
    image: "/images/clients/godrej-residential.jpg",
    logo: "/images/clients/logos/godrej.svg",
    projectHighlight: "Luxury High-Rise Developments",
  },
  {
    id: "tata",
    name: "Tata Projects",
    category: "Industrial & Transport",
    location: "National Corridors",
    image: "/images/clients/tata-projects.jpg",
    logo: "/images/clients/logos/tata.svg",
    projectHighlight: "New Parliament & Corridors",
  },
  {
    id: "dlf",
    name: "DLF Building India",
    category: "Commercial Parks",
    location: "NCR & Haryana",
    image: "/images/clients/dlf-commercial.jpg",
    logo: "/images/clients/logos/dlf.svg",
    projectHighlight: "DLF Cyber City & IT Parks",
  },
  {
    id: "adani",
    name: "Adani Infrastructure",
    category: "Mega Energy & Transport",
    location: "National Ports & Grid",
    image: "/images/clients/adani-infra.jpg",
    logo: "/images/clients/logos/adani.svg",
    projectHighlight: "Mundra Mega Port & Green Infra",
  },
];

const LOWER_ROW_PARTNERS: EnterprisePartner[] = [
  {
    id: "shapoorji",
    name: "Shapoorji Pallonji",
    category: "Engineering & Mega Projects",
    location: "Pan-India",
    image: "/images/clients/shapoorji-pallonji.jpg",
    logo: "/images/clients/logos/shapoorji.svg",
    projectHighlight: "Imperial Towers & Mega Bridges",
  },
  {
    id: "sobha",
    name: "Sobha Developers",
    category: "Premium Real Estate",
    location: "South & West",
    image: "/images/clients/sobha-luxury.jpg",
    logo: "/images/clients/logos/sobha.jpg",
    projectHighlight: "Townships & Luxury Villas",
  },
  {
    id: "kalpataru",
    name: "Kalpataru Limited",
    category: "Urban Infrastructure",
    location: "Western India",
    image: "/images/clients/kalpataru-urban.jpg",
    logo: "/images/clients/logos/kalpataru.svg",
    projectHighlight: "Skyline Infra & Commercial",
  },
  {
    id: "bses",
    name: "BSES Infrastructure",
    category: "Power & Utility Grid",
    location: "North India",
    image: "/images/clients/bses-grid.jpg",
    logo: "/images/clients/logos/bses.png",
    projectHighlight: "Substation & Transmission",
  },
  {
    id: "lodha",
    name: "Lodha Group",
    category: "Luxury Real Estate",
    location: "Mumbai & MMR",
    image: "/images/clients/lodha-luxury.jpg",
    logo: "/images/clients/logos/lodha.png",
    projectHighlight: "The World Towers & Palava",
  },
];

function ClientLogoMarqueeCard({ client }: { client: EnterpriseClientLogo }) {
  return (
    <div className="h-16 sm:h-20 px-5 sm:px-7 bg-white rounded-2xl border border-slate-200/90 shadow-xs flex items-center gap-3.5 sm:gap-4 mx-3 sm:mx-4 shrink-0 hover:border-blue-400 hover:shadow-md transition-all group cursor-default">
      <div className="w-12 sm:w-16 h-8 sm:h-10 flex items-center justify-center shrink-0 p-0.5">
        <img
          src={client.logo}
          alt={`${client.name} logo`}
          loading="lazy"
          decoding="async"
          className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-transform"
        />
      </div>
      <div className="flex flex-col text-left">
        <span className="text-xs sm:text-sm font-extrabold text-slate-900 tracking-tight group-hover:text-[#2120EA] transition-colors whitespace-nowrap">
          {client.name}
        </span>
        <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase whitespace-nowrap">
          {client.subtext}
        </span>
      </div>
    </div>
  );
}

function EnterpriseMarqueeCard({ partner }: { partner: EnterprisePartner }) {
  return (
    <div className="w-[300px] sm:w-[340px] md:w-[360px] shrink-0 mx-3 sm:mx-4 group bg-white rounded-2xl overflow-hidden border border-slate-200/90 hover:border-blue-400 transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 flex flex-col justify-between">
      {/* Top Project Showcase Banner */}
      <div className="relative w-full h-36 sm:h-40 overflow-hidden bg-slate-100">
        <Image
          src={partner.image}
          alt={`${partner.name} - ${partner.projectHighlight}`}
          fill
          sizes="360px"
          className="object-cover group-hover:scale-108 transition-transform duration-700 brightness-[0.92]"
        />

        {/* Visual Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-black/20 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between z-10">
          <span className="text-[10px] font-black text-slate-800 bg-white/95 backdrop-blur-md px-2 py-0.5 rounded-md shadow-xs border border-white/60">
            {partner.category}
          </span>
          <span className="inline-flex items-center gap-1 text-[9.5px] font-extrabold text-emerald-700 bg-emerald-50/95 backdrop-blur-md border border-emerald-300/80 px-2 py-0.5 rounded-full shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Active Site
          </span>
        </div>

        {/* Bottom Overlay Label */}
        <div className="absolute bottom-2.5 left-3 right-3 z-10 flex items-center justify-between">
          <p className="text-[11px] font-extrabold text-white drop-shadow-md truncate tracking-tight">
            {partner.projectHighlight}
          </p>
        </div>
      </div>

      {/* Card Body Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1.5">
            {/* Authentic Company Logo Box */}
            <div className="w-14 h-9 rounded-lg bg-white border border-slate-200/90 shadow-xs flex items-center justify-center p-1.5 shrink-0">
              <img
                src={partner.logo}
                alt={`${partner.name} logo`}
                loading="lazy"
                decoding="async"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm sm:text-[15px] font-black text-slate-900 tracking-tight group-hover:text-[#2120EA] transition-colors truncate">
                {partner.name}
              </h3>
              <p className="text-[11px] text-slate-500 font-medium truncate">
                {partner.category}
              </p>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
          <span className="text-slate-500 flex items-center gap-1 font-medium">
            <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
            <span>{partner.location}</span>
          </span>
          <span className="font-bold text-slate-700 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span>Verified Partner</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export function EnterprisePartnerWall() {
  return (
    <section className="cv-auto w-full bg-[#FAFAFC] pt-10 sm:pt-14 pb-14 sm:pb-20 border-t border-slate-200/80 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-14 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs sm:text-[13px] font-bold uppercase tracking-wider shadow-sm mb-3.5">
          <Building2 className="w-3.5 h-3.5 text-slate-700" />
          <span>ENTERPRISE CLIENTS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
          Trusted by India’s Premier Builders & EPC Giants
        </h2>
        <p className="mt-3.5 text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed font-normal max-w-3xl mx-auto">
          From smart cities and national highways to luxury high-rises, leading construction enterprises trust DLC for bulk, compliant tradesmen mobilization.
        </p>
      </div>

      {/* Triple Row Infinite Marquee Container (Row 1: RTL | Row 2: LTR | Row 3: RTL Logos) */}
      <div className="relative w-full space-y-6 sm:space-y-8">
        {/* ROW 1: UPPER PROJECT CARDS (Right to Left) */}
        <div className="flex w-max animate-[marquee-rtl_35s_linear_infinite] hover:[animation-play-state:paused]">
          {[...UPPER_ROW_PARTNERS, ...UPPER_ROW_PARTNERS].map((partner, idx) => (
            <EnterpriseMarqueeCard key={`upper-${partner.id}-${idx}`} partner={partner} />
          ))}
        </div>

        {/* ROW 2: LOWER PROJECT CARDS (Left to Right) */}
        <div className="flex w-max animate-marquee-ltr hover:[animation-play-state:paused]">
          {[...LOWER_ROW_PARTNERS, ...LOWER_ROW_PARTNERS].map((partner, idx) => (
            <EnterpriseMarqueeCard key={`lower-${partner.id}-${idx}`} partner={partner} />
          ))}
        </div>

        {/* ROW 3: ENTERPRISE LOGOS MARQUEE (Right to Left - Godrej, L&T, Tata, Phoenix, Sobha & More) */}
        <div className="flex w-max animate-[marquee-rtl_32s_linear_infinite] hover:[animation-play-state:paused] pt-2">
          {[...ENTERPRISE_CLIENT_LOGOS, ...ENTERPRISE_CLIENT_LOGOS].map((client, idx) => (
            <ClientLogoMarqueeCard key={`logo-${client.id}-${idx}`} client={client} />
          ))}
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// SECTION 7: INTERACTIVE CONTRACTOR SAVINGS & ROI CALCULATOR
// =============================================================================
export function ContractorSavingsCalculator() {
  const [workers, setWorkers] = useState(15);
  const [duration, setDuration] = useState(1); // months

  // Calculation parameters
  const hoursSaved = Math.round(workers * duration * 8);
  const rupeesSaved = (workers * duration * 3500).toLocaleString("en-IN");
  const attendanceAccuracy = "99.4%";

  return (
    <section className="cv-auto w-full bg-[#FAFAFC] py-20 sm:py-28 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-[#B45309] text-xs sm:text-[13px] font-bold uppercase tracking-wider shadow-sm mb-3.5">
            <Calculator className="w-3.5 h-3.5 text-[#B45309]" />
            <span>ROI & TIME CALCULATOR</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Calculate Your Job Site Savings
          </h2>
          <p className="mt-3.5 text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed font-normal">
            See how much project management time and recruiting overhead you eliminate by hiring verified tradesmen through Digital Labour Chowk.
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="bg-white rounded-3xl sm:rounded-[2.5rem] border border-slate-200/90 shadow-xl overflow-hidden p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Interactive Controls */}
            <div className="lg:col-span-7 space-y-8">
              {/* Slider: Number of Workers */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm sm:text-base font-extrabold text-slate-900">
                    Daily Tradesmen / Helpers Needed on Site:
                  </label>
                  <span className="text-2xl font-black text-[#2120EA] px-4 py-1 rounded-xl bg-blue-50 border border-blue-200">
                    {workers} Workers
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="60"
                  step="1"
                  value={workers}
                  onChange={(e) => setWorkers(parseInt(e.target.value, 10))}
                  className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#2120EA]"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-2 font-medium">
                  <span>2 Workers (Small Job)</span>
                  <span>30 Workers (Medium Site)</span>
                  <span>60+ Workers (Large Project)</span>
                </div>
              </div>

              {/* Duration Buttons */}
              <div>
                <label className="text-sm sm:text-base font-extrabold text-slate-900 block mb-3">
                  Project Duration:
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "1 Month", val: 1 },
                    { label: "3 Months", val: 3 },
                    { label: "6 Months", val: 6 },
                  ].map((dur) => (
                    <button
                      key={dur.val}
                      onClick={() => setDuration(dur.val)}
                      className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold border transition-all ${
                        duration === dur.val
                          ? "bg-[#D4A017] text-white border-[#D4A017] shadow-md shadow-amber-600/25"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {dur.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Comparison Table Highlights */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-100">
                  <span className="text-[11px] font-bold text-rose-700 uppercase tracking-wider block mb-1">
                    Traditional Chowk
                  </span>
                  <ul className="text-xs text-rose-950 space-y-1.5 font-medium">
                    <li>• 3-4 days lost hiring at chowk</li>
                    <li>• 15% middleman commission markups</li>
                    <li>• Zero identity or skill proof</li>
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                  <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider block mb-1">
                    Digital Labour Chowk
                  </span>
                  <ul className="text-xs text-emerald-950 space-y-1.5 font-medium">
                    <li>• 2-Hour rapid site matching</li>
                    <li>• 0% Middleman deductions</li>
                    <li>• 100% Aadhaar KYC verified</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Column: Live Savings Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 p-7 sm:p-8 text-white shadow-2xl relative overflow-hidden border border-slate-800">
                {/* Accent glow */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/20 rounded-full blur-2xl pointer-events-none" />

                <span className="inline-block text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase tracking-wider mb-4">
                  Estimated Site Value
                </span>

                <div className="mb-6">
                  <div className="text-xs text-slate-400 font-medium">Estimated Contractor Cost Savings:</div>
                  <div className="text-4xl sm:text-5xl font-black text-white tracking-tight mt-1 text-emerald-400">
                    ₹{rupeesSaved}*
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    *Savings from reduced idle site days, eliminated middleman commissions & zero recruiter fees.
                  </div>
                </div>

                <div className="space-y-3 pt-6 border-t border-slate-800">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-slate-400">Project Hours Saved:</span>
                    <span className="font-extrabold text-white">{hoursSaved} Hours</span>
                  </div>
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-slate-400">Biometric Attendance:</span>
                    <span className="font-extrabold text-emerald-400">{attendanceAccuracy}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-slate-400">Accident Insurance:</span>
                    <span className="font-extrabold text-blue-400">₹5,00,000 / Worker</span>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  <Link
                    href="https://onboarding.digitallabourchowk.com/login"
                    className="w-full py-3.5 px-6 rounded-xl bg-[#D4A017] hover:bg-[#B8860B] text-white font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-lg shadow-amber-600/30 flex items-center justify-center gap-2 transition-all transform active:scale-98"
                  >
                    <span>Hire Verified Workers Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/cost-estimator"
                    className="w-full py-3 px-6 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all group backdrop-blur-sm"
                  >
                    <Calculator className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
                    <span>House Construction Cost Estimator</span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Specialized House Construction Cost Estimator Banner */}
        <div className="mt-6 rounded-2xl bg-gradient-to-r from-blue-900/5 via-amber-500/10 to-blue-900/5 border border-slate-200/90 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-[#2120EA]/10 text-[#2120EA] flex items-center justify-center shrink-0">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-slate-900">
                Planning a Turnkey Residential House Construction Project?
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                Calculate comprehensive cost per sq.ft across 10+ Indian cities with material specifications & BOQ breakdown.
              </div>
            </div>
          </div>
          <Link
            href="/cost-estimator"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2120EA] hover:bg-[#1A1ABB] text-white font-heading font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-[#2120EA]/20 active:scale-98"
          >
            <span>Launch Cost Estimator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}

// =============================================================================
