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

export function PreservedSingle3DPhoneMockup() {
  return (
    <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[490px] my-6 lg:-my-20 lg:scale-145 xl:scale-155 lg:translate-y-4 transform hover:scale-[1.58] transition-transform duration-500 z-30 overflow-visible">
      <div className="relative w-full aspect-[896/1200] drop-shadow-[0_30px_60px_rgba(12,89,212,0.30)]">
        <Image
          src="/images/dlc-phone-mockup.webp"
          alt="Digital Labour Chowk Smartphone App Mockup - Worker Profiles & Job Matching"
          fill
          className="object-contain select-none pointer-events-none"
          sizes="(max-width: 768px) 340px, (max-width: 1024px) 400px, 490px"
        />
      </div>
    </div>
  );
}

// =============================================================================
// SECTION 5: APP DOWNLOAD CTA (Expansive Edge-to-Edge Banner, Morph Phone Showcase & Geometric Vector Murals)
// =============================================================================
export function AppDownloadSection() {
  const [activeApp, setActiveApp] = useState<"rojgar" | "thekedar">("rojgar");

  return (
    <section className="cv-auto w-full bg-[#FAFAFC] py-6 sm:py-10 lg:py-14 overflow-hidden relative">
      {/* Expansive Edge-to-Edge Container with Narrow Lateral Margins */}
      <div className="w-full max-w-[1536px] 2xl:max-w-[1680px] mx-auto px-2 sm:px-4 lg:px-6">
        
        {/* Massive Brand Blue Canvas with Custom Construction Vector Murals */}
        <div className="relative w-full rounded-[2.2rem] sm:rounded-[3rem] lg:rounded-[3.5rem] bg-gradient-to-br from-[#2120EA] via-[#094BB5] to-[#063380] border border-blue-400/30 shadow-[0_30px_90px_-20px_rgba(12,89,212,0.45)] overflow-hidden min-h-[580px] lg:min-h-[640px] xl:min-h-[680px] flex flex-col justify-between">
          
          {/* ===================================================================== */}
          {/* BACKGROUND VECTOR ARTWORK: CONSTRUCTION & ARCHITECTURAL MOTIFS       */}
          {/* (Inspired by Image 2 graphic composition, customized for DLC)         */}
          {/* ===================================================================== */}
          
          {/* Top-Right & Flank: Stylized Tower Crane & Overlapping Blueprint Polygons */}
          <div className="absolute -top-10 -right-10 w-[360px] sm:w-[480px] lg:w-[620px] xl:w-[720px] h-[480px] sm:h-[600px] lg:h-[720px] pointer-events-none select-none z-10 overflow-hidden">
            <svg
              viewBox="0 0 720 720"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full object-contain"
            >
              <defs>
                <linearGradient id="craneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id="polyGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.30" />
                  <stop offset="100%" stopColor="#2120EA" stopOpacity="0.05" />
                </linearGradient>
                <linearGradient id="polyGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.05" />
                </linearGradient>
                <linearGradient id="amberAccent" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#D97706" stopOpacity="0.08" />
                </linearGradient>
              </defs>

              {/* Sweeping Architectural Polygons & Petal Shapes (replacing floral elements) */}
              <path
                d="M720 0C540 80 420 220 380 420C480 340 600 280 720 260V0Z"
                fill="url(#polyGrad1)"
              />
              <path
                d="M720 180C580 240 480 360 440 540C540 460 640 420 720 400V180Z"
                fill="url(#polyGrad2)"
              />
              <path
                d="M680 0C520 120 460 260 420 400C380 280 440 140 560 40L680 0Z"
                fill="url(#amberAccent)"
              />
              
              {/* Drafting Compass Blueprint Arcs */}
              <circle cx="680" cy="40" r="260" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeDasharray="6 6" />
              <circle cx="680" cy="40" r="380" stroke="rgba(56,189,248,0.15)" strokeWidth="1.5" />
              <circle cx="680" cy="40" r="500" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

              {/* Stylized Tower Crane Vector Silhouette */}
              <g opacity="0.35" transform="translate(320, 40)">
                {/* Vertical Mast Column */}
                <rect x="220" y="80" width="24" height="420" fill="none" stroke="white" strokeWidth="2" />
                {/* Mast Cross Bracing (X-trusses) */}
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <g key={i}>
                    <line x1="220" y1={80 + i * 50} x2="244" y2={130 + i * 50} stroke="white" strokeWidth="1.5" />
                    <line x1="244" y1={80 + i * 50} x2="220" y2={130 + i * 50} stroke="white" strokeWidth="1.5" />
                  </g>
                ))}
                {/* Operator Cabin */}
                <rect x="206" y="55" width="22" height="26" rx="3" fill="#38BDF8" opacity="0.8" />
                <circle cx="217" cy="68" r="4" fill="white" />
                {/* Crane Peak Tower (A-Frame) */}
                <polygon points="232,0 216,55 248,55" fill="none" stroke="white" strokeWidth="2" />
                {/* Horizontal Working Jib (Boom) */}
                <line x1="-120" y1="55" x2="360" y2="55" stroke="white" strokeWidth="3" />
                <line x1="-120" y1="75" x2="360" y2="75" stroke="white" strokeWidth="2" />
                {/* Jib Internal Trusses */}
                {[-100, -50, 0, 50, 100, 150, 200, 250, 300].map((x, idx) => (
                  <line key={idx} x1={x} y1="55" x2={x + 25} y2="75" stroke="white" strokeWidth="1.2" />
                ))}
                {/* Counterweight Block on left */}
                <rect x="-140" y="45" width="30" height="38" rx="2" fill="#F59E0B" opacity="0.9" />
                {/* Tension Tie Cables from Peak */}
                <line x1="232" y1="0" x2="-120" y2="55" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1="232" y1="0" x2="180" y2="55" stroke="#38BDF8" strokeWidth="1.5" />
                <line x1="232" y1="0" x2="320" y2="55" stroke="#38BDF8" strokeWidth="1.5" />
                {/* Trolley & Hoist Cable holding structural I-Beam */}
                <rect x="120" y="75" width="16" height="8" rx="1" fill="white" />
                <line x1="128" y1="83" x2="128" y2="180" stroke="#38BDF8" strokeWidth="1.5" />
                <line x1="128" y1="180" x2="110" y2="205" stroke="white" strokeWidth="1.2" />
                <line x1="128" y1="180" x2="146" y2="205" stroke="white" strokeWidth="1.2" />
                {/* Suspended Steel Beam */}
                <rect x="90" y="205" width="76" height="10" rx="1" fill="#F59E0B" />
              </g>
            </svg>
          </div>

          {/* Top-Left Corner: Architectural Blueprint Curves & Geometric Contour Shapes */}
          <div className="absolute -top-12 -left-12 w-[300px] sm:w-[420px] lg:w-[520px] h-[300px] sm:h-[420px] lg:h-[520px] pointer-events-none select-none z-10 overflow-hidden">
            <svg
              viewBox="0 0 520 520"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full object-contain"
            >
              <path
                d="M0 0V380C140 340 260 240 320 120C240 60 120 20 0 0Z"
                fill="rgba(56,189,248,0.18)"
              />
              <path
                d="M0 0V260C100 220 180 140 220 40L0 0Z"
                fill="rgba(255,255,255,0.10)"
              />
              <circle cx="20" cy="20" r="280" stroke="rgba(255,255,255,0.10)" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx="20" cy="20" r="180" stroke="rgba(56,189,248,0.15)" strokeWidth="1" />
            </svg>
          </div>

          {/* Atmospheric Ambient Glows */}
          <div className="absolute top-1/3 left-1/4 w-[450px] h-[450px] bg-sky-400/20 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-indigo-500/25 rounded-full blur-[120px] pointer-events-none" />

          {/* ===================================================================== */}
          {/* MAIN THREE-COLUMN STAGE:                                              */}
          {/* Left Phone (Rojgar) | Center Conversion Hub | Right Phone (Thekedar)   */}
          {/* ===================================================================== */}
          <div className="relative z-20 w-full h-full flex flex-col justify-between pt-10 sm:pt-14 pb-0 px-4 sm:px-8 lg:px-10">
            
            {/* -------------------- CENTER CONVERSION HUB -------------------- */}
            <div className="max-w-md lg:max-w-lg xl:max-w-xl 2xl:max-w-2xl mx-auto text-center flex flex-col items-center">
              
              {/* Category Pill Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11px] sm:text-xs font-black uppercase tracking-widest shadow-lg mb-4 sm:mb-5">
                <Smartphone className="w-3.5 h-3.5 text-sky-300" />
                <span>DLC Mobile Ecosystem • India</span>
              </div>

              {/* Bold High-Impact Headline (Image 2 Typography Style) */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[54px] font-black text-white tracking-tight leading-[1.08] drop-shadow-sm">
                Download the app now!
              </h2>

              {/* Persona Switcher Tabs */}
              <div className="inline-flex items-center bg-black/25 backdrop-blur-md p-1 rounded-2xl border border-white/20 shadow-inner mt-4 sm:mt-5">
                <button
                  onClick={() => setActiveApp("rojgar")}
                  className={`flex items-center gap-2 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-[13px] font-extrabold tracking-wide transition-all ${
                    activeApp === "rojgar"
                      ? "bg-white text-[#2120EA] shadow-md"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Rojgar App (Workers)</span>
                </button>

                <button
                  onClick={() => setActiveApp("thekedar")}
                  className={`flex items-center gap-2 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-[13px] font-extrabold tracking-wide transition-all ${
                    activeApp === "thekedar"
                      ? "bg-[#F59E0B] text-slate-950 shadow-md"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  <HardHat className="w-3.5 h-3.5" />
                  <span>Thekedar App (Contractors)</span>
                </button>
              </div>

              {/* Persuasive Dynamic Subheading */}
              <p className="mt-4 text-xs sm:text-sm lg:text-base text-blue-100/90 leading-relaxed max-w-lg">
                {activeApp === "rojgar"
                  ? "Digital Labour Chowk Rojgar connects skilled tradesmen directly with contractors. Find verified daily wage work with 0% commission and same-day direct bank transfers."
                  : "Digital Labour Chowk Thekedar empowers builders and contractors to deploy 50+ pre-screened tradesmen in 2 hours with biometric muster rolls and 100% GST/PF compliance."}
              </p>

              {/* Value Feature Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-3">
                {activeApp === "rojgar" ? (
                  <>
                    <span className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-bold text-white bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      Zero Middlemen Fee
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-bold text-white bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      Instant Aadhaar KYC
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-bold text-white bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      Direct DBT Bank Pay
                    </span>
                  </>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-bold text-white bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-amber-300" />
                      2-Hour Dispatch SLA
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-bold text-white bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-amber-300" />
                      Biometric Attendance
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-bold text-white bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-amber-300" />
                      100% GST & PF Invoices
                    </span>
                  </>
                )}
              </div>

              {/* Conversion Module: High-Contrast QR Code & Official Store Buttons */}
              <div className="mt-5 sm:mt-6 bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-2xl border border-white/30 w-full max-w-md sm:max-w-lg">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-5">
                  
                  {/* High-Contrast SVG QR Code with Center DLC Shield */}
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 shadow-inner flex-shrink-0">
                      <svg
                        viewBox="0 0 120 120"
                        className="w-20 h-20 sm:w-24 sm:h-24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect width="120" height="120" fill="white" rx="8" />
                        <rect x="10" y="10" width="30" height="30" rx="4" fill={activeApp === "rojgar" ? "#2120EA" : "#D97706"} />
                        <rect x="16" y="16" width="18" height="18" fill="white" rx="2" />
                        <rect x="21" y="21" width="8" height="8" rx="1" fill={activeApp === "rojgar" ? "#2120EA" : "#D97706"} />

                        <rect x="80" y="10" width="30" height="30" rx="4" fill={activeApp === "rojgar" ? "#2120EA" : "#D97706"} />
                        <rect x="86" y="16" width="18" height="18" fill="white" rx="2" />
                        <rect x="91" y="21" width="8" height="8" rx="1" fill={activeApp === "rojgar" ? "#2120EA" : "#D97706"} />

                        <rect x="10" y="80" width="30" height="30" rx="4" fill={activeApp === "rojgar" ? "#2120EA" : "#D97706"} />
                        <rect x="16" y="86" width="18" height="18" fill="white" rx="2" />
                        <rect x="21" y="91" width="8" height="8" rx="1" fill={activeApp === "rojgar" ? "#2120EA" : "#D97706"} />

                        <rect x="46" y="14" width="6" height="6" fill="#1E293B" rx="1" />
                        <rect x="58" y="14" width="6" height="6" fill="#1E293B" rx="1" />
                        <rect x="68" y="14" width="6" height="6" fill="#1E293B" rx="1" />
                        <rect x="46" y="24" width="6" height="6" fill="#1E293B" rx="1" />
                        <rect x="58" y="28" width="6" height="6" fill="#1E293B" rx="1" />
                        <rect x="68" y="24" width="6" height="6" fill="#1E293B" rx="1" />

                        <rect x="46" y="46" width="6" height="6" fill={activeApp === "rojgar" ? "#2120EA" : "#D97706"} rx="1" />
                        <rect x="56" y="46" width="8" height="8" fill="#1E293B" rx="1" />
                        <rect x="68" y="50" width="6" height="6" fill={activeApp === "rojgar" ? "#2120EA" : "#D97706"} rx="1" />
                        <rect x="48" y="58" width="8" height="8" fill="#1E293B" rx="1" />
                        <rect x="62" y="60" width="6" height="6" fill="#1E293B" rx="1" />

                        <rect x="46" y="76" width="8" height="8" fill="#1E293B" rx="1" />
                        <rect x="58" y="74" width="6" height="6" fill={activeApp === "rojgar" ? "#2120EA" : "#D97706"} rx="1" />
                        <rect x="68" y="78" width="8" height="8" fill="#1E293B" rx="1" />
                        <rect x="46" y="88" width="6" height="6" fill="#1E293B" rx="1" />
                        <rect x="58" y="90" width="8" height="8" fill={activeApp === "rojgar" ? "#2120EA" : "#D97706"} rx="1" />

                        {/* Center DLC Logo Emblem */}
                        <rect x="52" y="52" width="16" height="16" rx="4" fill={activeApp === "rojgar" ? "#2120EA" : "#D97706"} />
                        <circle cx="60" cy="58" r="2.5" fill="white" />
                        <path d="M56 65C56 62.5 58 62 60 62C62 62 64 62.5 64 65" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>

                    <div className="text-left">
                      <div className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                        <QrCode className="w-3.5 h-3.5 text-[#2120EA]" />
                        <span>Instant Camera Scan</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        Point camera to install <br />
                        <strong className="text-slate-900 font-extrabold">
                          {activeApp === "rojgar" ? "DLC Rojgar App" : "DLC Thekedar App"}
                        </strong>
                      </p>
                    </div>
                  </div>

                  {/* Official Direct Store Badges */}
                  <div className="flex flex-col gap-2 w-full sm:w-auto">
                    {/* Google Play Button */}
                    <a
                      href={
                        activeApp === "rojgar"
                          ? "https://play.google.com/store/apps/details?id=com.digitallabourchowk.worker"
                          : "https://play.google.com/store/apps/details?id=com.digitallabourchowk.app"
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-black hover:bg-neutral-900 active:scale-95 text-white shadow-md transition-all group"
                    >
                      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M3.6 1.8L13.8 12L3.6 22.2C3.2 21.8 3 21.2 3 20.4V3.6C3 2.8 3.2 2.2 3.6 1.8Z" />
                        <path fill="#FBBC04" d="M17.4 8.4L13.8 12L17.4 15.6L20.8 13.7C21.7 13.2 21.7 12.3 20.8 11.8L17.4 8.4Z" />
                        <path fill="#EA4335" d="M13.8 12L3.6 1.8C4.1 1.4 4.8 1.4 5.6 1.8L17.4 8.4L13.8 12Z" />
                        <path fill="#34A853" d="M13.8 12L17.4 15.6L5.6 22.2C4.8 22.6 4.1 22.6 3.6 22.2L13.8 12Z" />
                      </svg>
                      <div className="flex flex-col text-left">
                        <span className="text-[8px] uppercase tracking-wider text-neutral-400 font-semibold leading-none">
                          GET IT ON
                        </span>
                        <span className="text-xs font-bold text-white tracking-tight leading-tight mt-0.5">
                          Google Play
                        </span>
                      </div>
                    </a>

                    {/* Apple App Store Button */}
                    <a
                      href="https://apps.apple.com/app/digital-labour-chowk"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-black hover:bg-neutral-900 active:scale-95 text-white shadow-md transition-all group"
                    >
                      <svg className="w-4 h-4 flex-shrink-0 fill-white" viewBox="0 0 24 24">
                        <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.09 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.13 16.69C20.1 16.79 19.7 18.17 18.71 19.5ZM14.88 5.25C15.54 4.45 16 3.32 15.87 2.2C14.9 2.24 13.69 2.85 13 3.65C12.4 4.34 11.88 5.5 12.03 6.6C13.12 6.68 14.23 6.05 14.88 5.25Z" />
                      </svg>
                      <div className="flex flex-col text-left">
                        <span className="text-[8px] uppercase tracking-wider text-neutral-400 font-semibold leading-none">
                          Download on the
                        </span>
                        <span className="text-xs font-bold text-white tracking-tight leading-tight mt-0.5">
                          App Store
                        </span>
                      </div>
                    </a>
                  </div>

                </div>
              </div>

              {/* Social Proof Trust Strip */}
              <div className="flex flex-wrap items-center justify-center gap-4 mt-4 text-xs text-white/80 font-bold mb-6 sm:mb-8">
                <div className="flex items-center gap-1.5">
                  <div className="flex text-amber-300">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                    ))}
                  </div>
                  <span className="font-extrabold text-white">4.8 / 5 Rating</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-white/40" />
                <div className="flex items-center gap-1 text-white">
                  <Download className="w-3.5 h-3.5 text-sky-300" />
                  <span>350,000+ Downloads Across India</span>
                </div>
              </div>

            </div>

            {/* -------------------- DUAL PHONE MORPH MOCKUPS (Grounded at Bottom Edge) -------------------- */}
            {/* Showcases 75-80% phone body, bottom 20-25% submerged into base for grounded, premium feel   */}
            <div className="relative w-full flex items-end justify-between pointer-events-none">
              
              {/* ==================== LEFT PHONE: ROJGAR APP (WORKERS) ==================== */}
              <div className="hidden lg:block absolute -bottom-16 xl:-bottom-20 left-1 lg:left-3 xl:left-8 w-[270px] xl:w-[325px] z-30 pointer-events-auto">
                {/* Hyper-Realistic Metallic Titanium Phone Chassis (Image 1 morph inspiration) */}
                <div className="relative w-full rounded-t-[3rem] p-[3px] bg-gradient-to-b from-[#3B4C68] via-[#1E293B] to-[#0A0F1D] shadow-[0_-25px_60px_rgba(0,0,0,0.6)] border-t border-l border-r border-sky-300/30">
                  
                  {/* Inner Dark Bezel */}
                  <div className="relative bg-black rounded-t-[2.75rem] p-2.5 pt-2 pb-0 flex flex-col h-[460px] xl:h-[490px] overflow-hidden">
                    
                    {/* Dynamic Island Pill Notch */}
                    <div className="w-24 h-5 bg-[#0a0a0a] rounded-full mx-auto mb-2 flex items-center justify-between px-2.5 shrink-0">
                      <div className="w-2 h-2 rounded-full bg-slate-800 ring-1 ring-slate-700" />
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/80 animate-pulse" />
                    </div>

                    {/* Phone Screen: DLC Rojgar App UI */}
                    <div className="bg-gradient-to-b from-[#0F1D38] via-[#122347] to-[#0A1324] rounded-t-[2.1rem] p-3 text-white flex flex-col justify-between h-full border border-blue-400/20 shadow-inner">
                      
                      {/* Status Bar */}
                      <div className="flex items-center justify-between text-[10px] text-blue-200/80 px-1 pb-2 border-b border-white/10">
                        <span className="font-bold">9:41</span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] font-black">5G</span>
                          <div className="w-3.5 h-2 border border-white/60 rounded-xs p-0.5 flex items-center">
                            <div className="w-full h-full bg-emerald-400 rounded-2xs" />
                          </div>
                        </div>
                      </div>

                      {/* User Header (Styled after Image 1 "Good morning, Charles!" card) */}
                      <div className="mt-2.5 p-2.5 rounded-2xl bg-gradient-to-r from-[#2120EA] to-[#1E6BEE] border border-blue-300/30 shadow-md">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="relative w-8 h-8 rounded-full bg-white/20 border border-white/40 overflow-hidden shrink-0">
                              <Image
                                src="/images/popular-searches/mason-rajmistri.webp"
                                alt="Worker profile"
                                fill
                                sizes="32px"
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <div className="text-[11px] font-black leading-tight text-white">Namaste, Ramesh</div>
                              <div className="text-[9px] text-emerald-300 font-extrabold flex items-center gap-1">
                                <CheckCircle2 className="w-2.5 h-2.5" />
                                Aadhaar KYC Verified
                              </div>
                            </div>
                          </div>
                          <span className="text-[8.5px] font-black px-2 py-0.5 rounded-full bg-white/20 text-white">
                            ROJGAR
                          </span>
                        </div>
                      </div>

                      {/* Daily Wage Rate Highlight (Inspired by 27 SEP widget in Image 1) */}
                      <div className="my-2 p-2.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-[9px] text-blue-200 uppercase tracking-wider font-extrabold block">
                              Active Daily Wage Rate
                            </span>
                            <span className="text-base font-black text-white">₹850 / Day</span>
                          </div>
                          <span className="px-2 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-[9px] font-black border border-emerald-400/30">
                            💸 0% Commission
                          </span>
                        </div>
                      </div>

                      {/* Live Job Feed */}
                      <div className="space-y-1.5 flex-1">
                        <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                          <div>
                            <div className="text-[10px] font-bold text-white">Mason / Rajmistri</div>
                            <div className="text-[8.5px] text-blue-200">Sector 62, Noida Metro Site</div>
                          </div>
                          <span className="text-[10px] font-black text-emerald-400">₹850/Day</span>
                        </div>

                        <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                          <div>
                            <div className="text-[10px] font-bold text-white">Shuttering Carpenter</div>
                            <div className="text-[8.5px] text-blue-200">Cyber City High-Rise</div>
                          </div>
                          <span className="text-[10px] font-black text-emerald-400">₹900/Day</span>
                        </div>
                      </div>

                      {/* Bottom Native Apply Button */}
                      <div className="pt-2">
                        <div className="w-full py-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#2120EA] text-slate-950 font-black text-[10.5px] uppercase tracking-wider text-center shadow-md">
                          Apply With 1-Tap →
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>

              {/* ==================== RIGHT PHONE: THEKEDAR APP (CONTRACTORS) ==================== */}
              <div className="hidden lg:block absolute -bottom-16 xl:-bottom-20 right-1 lg:right-3 xl:right-8 w-[270px] xl:w-[325px] z-30 pointer-events-auto">
                {/* Hyper-Realistic Metallic Phone Chassis */}
                <div className="relative w-full rounded-t-[3rem] p-[3px] bg-gradient-to-b from-[#473B28] via-[#241E15] to-[#0F0D09] shadow-[0_-25px_60px_rgba(0,0,0,0.6)] border-t border-l border-r border-amber-300/30">
                  
                  {/* Inner Dark Bezel */}
                  <div className="relative bg-black rounded-t-[2.75rem] p-2.5 pt-2 pb-0 flex flex-col h-[460px] xl:h-[490px] overflow-hidden">
                    
                    {/* Dynamic Island Pill Notch */}
                    <div className="w-24 h-5 bg-[#0a0a0a] rounded-full mx-auto mb-2 flex items-center justify-between px-2.5 shrink-0">
                      <div className="w-2 h-2 rounded-full bg-amber-950 ring-1 ring-amber-900" />
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    </div>

                    {/* Phone Screen: DLC Thekedar App UI */}
                    <div className="bg-gradient-to-b from-[#251B10] via-[#1D150B] to-[#0D0904] rounded-t-[2.1rem] p-3 text-white flex flex-col justify-between h-full border border-amber-400/20 shadow-inner">
                      
                      {/* Status Bar */}
                      <div className="flex items-center justify-between text-[10px] text-amber-200/80 px-1 pb-2 border-b border-white/10">
                        <span className="font-bold">9:41</span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] font-black">5G</span>
                          <div className="w-3.5 h-2 border border-white/60 rounded-xs p-0.5 flex items-center">
                            <div className="w-full h-full bg-amber-400 rounded-2xs" />
                          </div>
                        </div>
                      </div>

                      {/* Contractor Header */}
                      <div className="mt-2.5 p-2.5 rounded-2xl bg-gradient-to-r from-amber-600 to-[#D4A017] border border-amber-300/40 shadow-md">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-white/20 border border-white/40 flex items-center justify-center text-sm font-black text-white shrink-0">
                              🏗️
                            </div>
                            <div>
                              <div className="text-[11px] font-black leading-tight text-white">Apex Construction</div>
                              <div className="text-[9px] text-amber-100 font-extrabold flex items-center gap-1">
                                Sector 150 Project • Active
                              </div>
                            </div>
                          </div>
                          <span className="text-[8.5px] font-black px-2 py-0.5 rounded-full bg-white/20 text-white">
                            THEKEDAR
                          </span>
                        </div>
                      </div>

                      {/* Live Dispatch Attendance Widget */}
                      <div className="my-2 p-2.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-[9px] text-amber-200 uppercase tracking-wider font-extrabold block">
                              Biometric Muster Roll
                            </span>
                            <span className="text-base font-black text-white">15 / 15 Present</span>
                          </div>
                          <span className="px-2 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-[9px] font-black border border-emerald-400/30">
                            100% On-Time
                          </span>
                        </div>
                      </div>

                      {/* Dispatch & Compliance Feed */}
                      <div className="space-y-1.5 flex-1">
                        <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                          <div>
                            <div className="text-[10px] font-bold text-white">Batch #408 Requirement</div>
                            <div className="text-[8.5px] text-amber-200">15 Bar Benders & Masons</div>
                          </div>
                          <span className="text-[10px] font-black text-emerald-400">Matched</span>
                        </div>

                        <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                          <div>
                            <div className="text-[10px] font-bold text-white">Statutory Billing (GST & PF)</div>
                            <div className="text-[8.5px] text-amber-200">BOCW Compliant Invoice</div>
                          </div>
                          <span className="text-[10px] font-black text-amber-300">Generated</span>
                        </div>
                      </div>

                      {/* Bottom Native Post Requirement Button */}
                      <div className="pt-2">
                        <div className="w-full py-2 rounded-xl bg-gradient-to-r from-amber-400 to-[#F59E0B] text-slate-950 font-black text-[10.5px] uppercase tracking-wider text-center shadow-md">
                          Post Requirement →
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

// =============================================================================

export default AppDownloadSection;
