"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, ArrowRight, ChevronDown } from "lucide-react";
import WorkerTradesGrid from "@/components/WorkerTradesGrid";
import WorkerReelsCarousel from "@/components/WorkerReelsCarousel";
import WorkerBillboardCTA from "@/components/WorkerBillboardCTA";

export default function WorkerPage() {
  const PLAY_STORE_URL =
    "https://play.google.com/store/apps/details?id=com.digitallabourchowk.dlc";

  return (
    <main className="w-full min-h-screen bg-white">
      {/* =========================================================================
          SECTION 2: 2-COLUMN SPLIT HERO (ABOVE THE FOLD)
         ========================================================================= */}
      <section className="w-full bg-white border-b border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-8 sm:py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column (~45%): Badge, Headline, 1-line Subtext & Dual CTAs */}
            <div className="lg:col-span-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#2120EA] text-xs font-bold mb-4 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>11 Core Crafts &amp; Leadership Roles • Direct App Hiring</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-black text-[#1E1926] tracking-tight leading-[1.12]">
                Sabhi Shramik Shreniyan,{" "}
                <span className="text-[#2120EA] block sm:inline">
                  Ek Hi Platform Par Uplabdh
                </span>
              </h1>

              <p className="mt-3.5 text-sm sm:text-base text-[#78787C] leading-relaxed">
                Connect directly with 3.5 Lakh+ Aadhaar-verified craftsmen, supervisors, and civil trades across India with 0% commission.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2120EA] hover:bg-[#1A1ABB] text-white font-heading font-bold text-xs sm:text-sm tracking-wider uppercase shadow-md shadow-[#2120EA]/25 transition-all active:scale-95"
                >
                  <span>Join Now</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#worker-grid"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#F1F4F9] text-[#1E1926] hover:text-[#2120EA] border border-slate-300 hover:border-[#2120EA]/40 font-heading font-bold text-xs sm:text-sm tracking-wide transition-all"
                >
                  <span>Explore 11 Trades</span>
                  <ChevronDown className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Column (~55%): Animated Worksite Scene with Soft Light-Blue Glow */}
            <div className="lg:col-span-7 relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(33,32,234,0.08)_0%,rgba(0,162,255,0.05)_48%,transparent_75%)] blur-2xl"
              />
              <Image
                src="/images/worker-hero-site.webp"
                alt="Digital Labour Chowk interactive construction site workforce overview"
                width={640}
                height={360}
                priority
                quality={85}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="relative z-10 w-full h-auto object-contain mix-blend-multiply select-none pointer-events-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: 3x4 UNIFIED GRID OF 11 TRADES + 1 DOWNLOAD APP CTA CARD */}
      <WorkerTradesGrid />

      {/* SECTION 4: WORKER REELS INSPIRATION CAROUSEL */}
      <WorkerReelsCarousel />

      {/* SECTION 5: OUTDOOR BILLBOARD HOARDING CTA (BROWN CORRUGATED WALL + ROYAL BLUE BOARD) */}
      <WorkerBillboardCTA />

      {/* MARGIN SPACING BETWEEN SECTION 5 AND FOOTER */}
      <div className="w-full h-16 sm:h-24 lg:h-28 bg-white" />
    </main>
  );
}
