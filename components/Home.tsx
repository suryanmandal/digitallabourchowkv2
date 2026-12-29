"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  ChevronRight,
  ChevronLeft,
  Sparkles,
  CheckCircle2,
  Play,
  X,
} from "lucide-react";
import { BuilderEnquiryCard } from "@/components/FloatingBuilderCTA";
import { ENTERPRISE_CLIENT_LOGOS, HERO_SUPPORT_PARTNERS } from "@/components/home/homeData";
import { SectionSkeleton } from "@/components/ui/Skeleton";

const StatsMarqueeSection = dynamic(() => import("@/components/home/StatsMarqueeSection"), {
  loading: () => <SectionSkeleton heightClass="min-h-[240px]" />,
});
const EnterpriseAndCalcSections = dynamic(
  () => import("@/components/home/EnterpriseAndCalcSections"),
  { loading: () => <SectionSkeleton heightClass="min-h-[520px]" /> }
);
const HowItWorksSection = dynamic(() => import("@/components/home/HowItWorksSection"), {
  loading: () => <SectionSkeleton heightClass="min-h-[560px]" />,
});
const TestimonialsAndFAQSections = dynamic(
  () => import("@/components/home/TestimonialsAndFAQSections"),
  { loading: () => <SectionSkeleton heightClass="min-h-[520px]" /> }
);
const AppDownloadSection = dynamic(() => import("@/components/home/AppDownloadSection"), {
  loading: () => <SectionSkeleton heightClass="min-h-[420px]" />,
});
const NewsAndMediaSection = dynamic(() => import("@/components/home/NewsAndMediaSection"), {
  loading: () => <SectionSkeleton heightClass="min-h-[400px]" />,
});
const FloatingBuilderCTA = dynamic(() => import("@/components/FloatingBuilderCTA"), { ssr: false });

// SECTION 1: LIGHT THEME HERO (Headline + Logo Marquee + Right Enquiry CTA Card)
// =============================================================================
export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#F1F4F9] via-[#FFFFFF] to-[#F1F4F9] border-b border-slate-200/80">
      {/* Subtle studio radial ambient glows */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-indigo-400/[0.08] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-blue-500/[0.08] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-7 lg:gap-y-6 lg:gap-x-10 xl:gap-x-12 items-start">
          {/* Row 1 Left: Eyebrow, Main Headline & Subtitle */}
          <div className="lg:col-span-7 text-left">
            <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.14em] text-emerald-700 mb-2.5 sm:mb-3">
              INDIA&apos;S #1 CONSTRUCTION WORKFORCE PLATFORM
            </p>

            <h1 className="text-[32px] sm:text-4xl lg:text-[46px] xl:text-[50px] font-black text-[#1E1926] tracking-tight leading-[1.1]">
              Your workforce search <span className="text-[#2120EA] whitespace-nowrap">ends here</span>
            </h1>

            <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-[17px] text-[#78787C] leading-relaxed max-w-xl">
              Discover 3.5 Lakh+ Aadhaar-verified masons, carpenters, bar benders &amp; helpers across 6,000+ cities.
            </p>
          </div>

          {/* Right Column (Spans both rows on Desktop; sits right below headline on Mobile) */}
          <div className="lg:col-span-5 lg:row-span-2 lg:self-center w-full max-w-[440px] mx-auto lg:ml-auto lg:mr-0">
            <BuilderEnquiryCard variant="embedded" source="Hero Builder Desk" />
          </div>

          {/* Row 2 Left: Backed & Supported By + Logo-Only Companies Marquee */}
          <div className="lg:col-span-7 min-w-0 text-center lg:text-left">
            {/* Proud to Support / Backed By */}
            <div>
              <p className="text-xs sm:text-sm font-bold text-slate-800 mb-3">
                Proud to Support &amp; Backed By
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 sm:gap-7">
                {HERO_SUPPORT_PARTNERS.map((partner, idx) => (
                  <img
                    key={partner.id}
                    src={partner.logo}
                    alt={partner.name}
                    width={110}
                    height={40}
                    fetchPriority={idx < 2 ? "high" : undefined}
                    className="h-8 sm:h-10 w-auto max-w-[110px] object-contain mix-blend-multiply opacity-90 hover:opacity-100 transition-opacity select-none"
                  />
                ))}
              </div>
            </div>

            {/* Trusted Companies Marquee — Logos Only */}
            <div className="mt-6 sm:mt-7">
              <p className="text-xs sm:text-sm font-bold text-slate-800 mb-3">
                Trusted by 50+ EPC giants &amp; 20,000+ contractors for hiring
              </p>

              <div className="relative w-full overflow-hidden py-1">
                <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-r from-[#F9F9FC] to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-l from-[#F5F8FE] to-transparent z-10 pointer-events-none" />

                <div className="flex items-center w-max animate-[marquee-rtl_30s_linear_infinite] hover:[animation-play-state:paused]">
                  {[...ENTERPRISE_CLIENT_LOGOS, ...ENTERPRISE_CLIENT_LOGOS].map((client, idx) => (
                    <div
                      key={`hero-logo-${client.id}-${idx}`}
                      className="flex items-center justify-center shrink-0 mx-4 sm:mx-6"
                      title={client.name}
                    >
                      <img
                        src={client.logo}
                        alt={client.name}
                        width={108}
                        height={36}
                        className="h-7 sm:h-9 w-auto max-w-[108px] object-contain mix-blend-multiply rounded-sm opacity-85 hover:opacity-100 transition-opacity select-none"
                      />
                    </div>
                  ))}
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
// SECTION 2: POPULAR SEARCHES (2-Row 3-Col Grid with 5 Worker Cutouts)
// =============================================================================
interface SearchCardProps {
  rank: number;
  title: string;
  subtitle?: string;
  hindi: string;
  watermark: string;
  imageSrc: string;
  altText: string;
  href: string;
}

const POPULAR_SEARCH_CARDS: SearchCardProps[] = [
  {
    rank: 1,
    title: "Masons /",
    subtitle: "Rajmistri",
    hindi: "(राजमिस्त्री)",
    watermark: "Masons",
    imageSrc: "/images/popular-searches/mason-rajmistri.webp",
    altText: "Professional Mason with Trowel",
    href: "https://onboarding.digitallabourchowk.com/login",
  },
  {
    rank: 2,
    title: "General Labour &",
    subtitle: "Helpers",
    hindi: "(हेल्पर / बेलदार)",
    watermark: "Helpers",
    imageSrc: "/images/popular-searches/general-labour.webp",
    altText: "Construction Helper with Safety Helmet",
    href: "https://onboarding.digitallabourchowk.com/login",
  },
  {
    rank: 3,
    title: "Shuttering",
    subtitle: "Carpenters",
    hindi: "(शटरिंग कारपेंटर)",
    watermark: "Carpenters",
    imageSrc: "/images/popular-searches/shuttering-carpenter.webp",
    altText: "Formwork Carpenter with Spirit Level",
    href: "https://onboarding.digitallabourchowk.com/login",
  },
  {
    rank: 4,
    title: "Bar Benders &",
    subtitle: "Steel Fixers",
    hindi: "(सरिया मिस्त्री)",
    watermark: "Bar Benders",
    imageSrc: "/images/popular-searches/bar-bender.webp",
    altText: "Rebar Steel Fixer Craftsman",
    href: "https://onboarding.digitallabourchowk.com/login",
  },
  {
    rank: 5,
    title: "Electricians &",
    subtitle: "Plumbers",
    hindi: "(इलेक्ट्रीशियन / प्लंबर)",
    watermark: "Electricians",
    imageSrc: "/images/popular-searches/electrician-plumber.webp",
    altText: "Certified Electrician and Plumber",
    href: "https://onboarding.digitallabourchowk.com/login",
  },
];

export function PopularSearches() {
  const [mobileIndex, setMobileIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToIndex = (idx: number) => {
    const nextIdx = Math.max(0, Math.min(idx, POPULAR_SEARCH_CARDS.length - 1));
    setMobileIndex(nextIdx);
    if (scrollRef.current) {
      const child = scrollRef.current.children[nextIdx] as HTMLElement;
      if (child) {
        child.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    }
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const scrollLeft = container.scrollLeft;
    const itemWidth = container.children[0]?.clientWidth || 300;
    const newIndex = Math.round(scrollLeft / (itemWidth + 16));
    if (newIndex >= 0 && newIndex < POPULAR_SEARCH_CARDS.length && newIndex !== mobileIndex) {
      setMobileIndex(newIndex);
    }
  };

  return (
    <section className="w-full bg-white py-14 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* MOBILE VIEW: Interactive Swipeable Card Carousel (md:hidden) */}
        <div className="md:hidden">
          {/* Mobile Header with Title and Left/Right Nav Controls */}
          <div className="flex items-end justify-between mb-6">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight leading-[1.08]">
              Popular Searches <br />
              <span className="text-slate-950 font-black">on Digital</span> <br />
              <span className="text-slate-950 font-black">Labour Chowk</span>
            </h2>

            {/* Mobile Carousel Navigation Arrows */}
            <div className="flex items-center gap-2 mb-1 flex-shrink-0">
              <button
                type="button"
                onClick={() => scrollToIndex(mobileIndex - 1)}
                disabled={mobileIndex === 0}
                aria-label="Previous category"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-slate-800 transition-all active:scale-95 border border-slate-200"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(mobileIndex + 1)}
                disabled={mobileIndex === POPULAR_SEARCH_CARDS.length - 1}
                aria-label="Next category"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-slate-800 transition-all active:scale-95 border border-slate-200"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mobile Carousel Snap Track */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 pb-2 -mx-4 px-4 scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {POPULAR_SEARCH_CARDS.map((card, idx) => (
              <div key={card.rank} className="w-[85vw] max-w-[340px] flex-shrink-0 snap-center">
                <Link
                  href={card.href}
                  className="group relative bg-[#FBFBFB] hover:bg-white rounded-3xl p-7 border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-xl hover:border-slate-200 transition-all duration-300 h-[280px] flex flex-col justify-between overflow-hidden block"
                >
                  {/* Top Text: Rank & Category Name */}
                  <div className="relative z-10 max-w-[62%] h-[115px] flex flex-col justify-start">
                    <span className="block text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-2">
                      TRENDING AT #{card.rank}
                    </span>

                    <h3 className="text-xl font-bold text-slate-950 leading-tight group-hover:text-[#2120EA] transition-colors">
                      {card.title} {card.subtitle && <span className="block">{card.subtitle}</span>}
                    </h3>

                    <p className="text-xs font-medium text-slate-500 mt-1">
                      {card.hindi}
                    </p>
                  </div>

                  {/* Watermark Background Outline Text */}
                  <div
                    aria-hidden="true"
                    className="absolute right-4 bottom-2 text-5xl font-black stroke-watermark pointer-events-none select-none z-0"
                  >
                    {card.watermark}
                  </div>

                  {/* Cutout Worker Photo (Anchored Bottom-Right) */}
                  <div className="absolute right-0 bottom-0 w-40 h-52 z-10 pointer-events-none">
                    <Image
                      src={card.imageSrc}
                      alt={card.altText}
                      fill
                      sizes="160px"
                      className="object-contain object-bottom transition-transform duration-300 group-hover:scale-105"
                      priority={idx <= 1}
                    />
                  </div>

                  {/* Bottom-Left Action Link */}
                  <div className="relative z-10 pt-4 flex items-center gap-1 text-xs font-semibold text-slate-900 group-hover:text-[#2120EA] transition-colors">
                    <span>View all</span>
                    <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {/* Mobile Pagination Dots */}
          <div className="flex items-center justify-center gap-1.5 mt-4">
            {POPULAR_SEARCH_CARDS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`Go to card ${idx + 1}`}
                className={`transition-all duration-300 rounded-full ${
                  idx === mobileIndex
                    ? "w-6 h-1.5 bg-[#2120EA]"
                    : "w-1.5 h-1.5 bg-slate-200 hover:bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* DESKTOP VIEW: Preserved 100% Exactly (hidden md:grid) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {/* Row 1, Column 1: Main Section Title */}
          <div className="flex flex-col justify-center pr-4 py-6 lg:py-0">
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-slate-950 tracking-tight leading-[1.08]">
              Popular Searches <br />
              <span className="text-slate-950 font-black">on Digital</span> <br />
              <span className="text-slate-950 font-black">Labour Chowk</span>
            </h2>
          </div>

          {/* Cards 1 to 5 */}
          {POPULAR_SEARCH_CARDS.map((card) => (
            <Link
              key={card.rank}
              href={card.href}
              className="group relative bg-[#FBFBFB] hover:bg-white rounded-3xl p-7 border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-xl hover:border-slate-200 transition-all duration-300 h-[265px] sm:h-[285px] flex flex-col justify-between overflow-hidden"
            >
              {/* Top Text: Rank & Category Name */}
              <div className="relative z-10 max-w-[62%] h-[115px] flex flex-col justify-start">
                <span className="block text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-2">
                  TRENDING AT #{card.rank}
                </span>

                <h3 className="text-xl sm:text-[22px] font-bold text-slate-950 leading-tight group-hover:text-[#2120EA] transition-colors">
                  {card.title} {card.subtitle && <span className="block">{card.subtitle}</span>}
                </h3>

                <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
                  {card.hindi}
                </p>
              </div>

              {/* Watermark Background Outline Text */}
              <div
                aria-hidden="true"
                className="absolute right-4 bottom-2 text-5xl sm:text-6xl font-black stroke-watermark pointer-events-none select-none z-0"
              >
                {card.watermark}
              </div>

              {/* Cutout Worker Photo (Anchored Bottom-Right) */}
              <div className="absolute right-0 bottom-0 w-36 sm:w-44 h-48 sm:h-56 z-10 pointer-events-none">
                <Image
                  src={card.imageSrc}
                  alt={card.altText}
                  fill
                  sizes="(max-width: 768px) 144px, 176px"
                  className="object-contain object-bottom transition-transform duration-300 group-hover:scale-105"
                  priority={card.rank <= 2}
                />
              </div>

              {/* Bottom-Left Action Link */}
              <div className="relative z-10 pt-4 flex items-center gap-1 text-xs font-semibold text-slate-900 group-hover:text-[#2120EA] transition-colors">
                <span>View all</span>
                <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}

// =============================================================================
// HORIZONTAL BANNER: BHARAT KE SUPER FOUNDERS (6:57 Documentary Modal)
// =============================================================================
export function SuperFounderBanner() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <section className="w-full my-4 sm:my-8 lg:my-10 p-0 overflow-hidden bg-black">
        <div
          onClick={() => setIsOpen(true)}
          className="group relative w-full bg-black cursor-pointer overflow-hidden transition-all duration-300 hover:brightness-105 active:scale-[0.999]"
          title="Click to watch Digital Labour Chowk on Bharat Ke Super Founders (6:57 min)"
        >
          <div className="relative w-full aspect-[1366/172] bg-black flex items-center justify-center">
            <Image
              src="/images/super-founder-banner.webp"
              alt="Bharat Ke Super Founders - Digital Labour Chowk"
              width={1366}
              height={172}
              className="w-full h-auto object-cover sm:object-fill block select-none pointer-events-none"
              sizes="100vw"
            />

            {/* Desktop Hover Overlay with Play Button */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:flex items-center justify-center">
              <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-black/80 backdrop-blur-md border border-white/25 text-white shadow-2xl transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                <span className="w-8 h-8 rounded-full bg-[#2120EA] flex items-center justify-center text-white text-sm pl-0.5 shadow-md">
                  ▶
                </span>
                <span className="text-sm sm:text-base font-semibold tracking-wide">
                  Watch Full Film <span className="text-neutral-300 font-normal">(6:57 min)</span>
                </span>
              </div>
            </div>

            {/* Responsive Live Watch Film Pill Badge */}
            <div className="absolute top-2 right-3 sm:top-3 sm:right-6 lg:right-10 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-white shadow-md">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="font-semibold text-[10px] sm:text-xs text-neutral-100 tracking-wide">
                Watch Film • 6:57m
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Video Popup Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 md:p-10 animate-in fade-in duration-200"
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-3 right-3 sm:top-6 sm:right-6 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-white/25 active:scale-95 border border-white/20 text-white flex items-center justify-center text-lg sm:text-xl transition-all duration-200 z-50 focus:outline-none"
            aria-label="Close video"
          >
            ✕
          </button>

          <div
            className="relative w-full max-w-5xl aspect-video bg-black rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src="https://player.vimeo.com/video/1156756201?h=7bce0b5203&autoplay=1&muted=0&controls=1"
              className="w-full h-full border-0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="Digital Labour Chowk - Bharat Ke Super Founders Documentary"
            />
          </div>
        </div>
      )}
    </>
  );
}

// =============================================================================
// SECTION 3: CURTAIN REVEAL SCROLL ANIMATION (3 Sticky Stacking Stakeholder Cards)
// =============================================================================
interface CurtainCard {
  id: string;
  buttonHref: string;
  desktopImageSrc: string;
  mobileImageSrc: string;
  imageAlt: string;
  zIndex: number;
}

const CURTAIN_CARDS: CurtainCard[] = [
  {
    id: "find-job",
    buttonHref: "/worker",
    desktopImageSrc: "/images/unified-workforce.webp",
    mobileImageSrc: "/images/unified-workforce-mobile.webp",
    imageAlt: "01 The Workforce - The chowk, now on every phone. 3,50,000+ verified workers on Digital Labour Chowk.",
    zIndex: 10,
  },
  {
    id: "find-workers",
    buttonHref: "https://onboarding.digitallabourchowk.com/login",
    desktopImageSrc: "/images/unified-contractors.webp",
    mobileImageSrc: "/images/unified-contractors-mobile.webp",
    imageAlt: "02 The Contractors - No more morning chowk rounds. Crew Matched Instantly.",
    zIndex: 20,
  },
  {
    id: "find-business",
    buttonHref: "/business",
    desktopImageSrc: "/images/unified-industry.webp",
    mobileImageSrc: "/images/unified-industry-mobile.webp",
    imageAlt: "03 The Industry - India is building. We staff it. 98.4% reliability across 6,000+ cities.",
    zIndex: 30,
  },
];

export function CurtainRevealSection() {
  return (
    <section className="w-full bg-white pt-10 sm:pt-14 pb-10 relative">
      {/* STICKY SECTION HEADER: Stays pinned right beneath navbar ("break" stays on ONE UNIFIED PLATFORM) */}
      <div className="sticky top-[94px] sm:top-[110px] z-40 w-full bg-white/95 backdrop-blur-xs border-b border-slate-100/80 py-3 sm:py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Top Unified Platform Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD8BE] text-[#E65100] text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-xs mb-1.5 sm:mb-2">
            <Sparkles className="w-3 h-3 text-[#E65100] fill-[#E65100]" />
            <span>ONE UNIFIED PLATFORM</span>
          </div>

          {/* Main Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#1E1926] tracking-tight leading-tight">
            Connecting the Construction Workforce
          </h2>
        </div>
      </div>

      {/* CURTAIN REVEAL STACKING TRACK
          - Phone & Tablet (< lg): Identical full-frame 4:5 portrait WebP posters (max-w-[440px], edge-to-edge fill)
          - Desktop (lg+): Full-width widescreen 2000x857 WebP banners */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-5 sm:pt-6 relative">
        {CURTAIN_CARDS.map((card, index) => {
          const isFirst = index === 0;
          const isLast = index === CURTAIN_CARDS.length - 1;
          const isExternal = card.buttonHref.startsWith("http");

          const frameContent = (
            <div
              className={`relative mx-auto w-full max-w-[440px] lg:max-w-none aspect-[4/5] lg:aspect-[2000/934] rounded-2xl lg:rounded-3xl border border-slate-200/90 bg-white overflow-hidden transition-all duration-300 ${
                !isFirst
                  ? "shadow-[0_-16px_36px_rgba(0,0,0,0.14),0_24px_48px_rgba(0,0,0,0.1)]"
                  : "shadow-[0_16px_40px_rgba(0,0,0,0.08)]"
              }`}
            >
              {/* Mobile & Tablet (< lg): Dedicated 4:5 Portrait Poster (Full Frame) */}
              <Image
                src={card.mobileImageSrc}
                alt={card.imageAlt}
                fill
                className="object-cover object-center lg:hidden select-none pointer-events-none"
                sizes="(max-width: 1023px) 440px, 1px"
              />

              {/* Desktop (lg+): Dedicated 2000x857 Widescreen Banner (Full Frame) */}
              <Image
                src={card.desktopImageSrc}
                alt={card.imageAlt}
                fill
                className="hidden lg:block object-cover object-center select-none pointer-events-none"
                sizes="(min-width: 1024px) 1280px, 1px"
              />
            </div>
          );

          return (
            <div
              key={card.id}
              className={`sticky top-[220px] sm:top-[224px] ${
                isLast ? "mb-0" : "mb-5 sm:mb-7"
              }`}
              style={{ zIndex: card.zIndex }}
            >
              {isExternal ? (
                <a
                  href={card.buttonHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={card.imageAlt}
                  className="block group max-w-[440px] lg:max-w-none mx-auto"
                >
                  {frameContent}
                </a>
              ) : (
                <Link
                  href={card.buttonHref}
                  aria-label={card.imageAlt}
                  className="block group max-w-[440px] lg:max-w-none mx-auto"
                >
                  {frameContent}
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

// =============================================================================

// =============================================================================
// MAIN HOME PAGE CONTENT COMPONENT (Sections 1-3 Eager, Below-Fold Code Split)
// =============================================================================
export default function HomeContent() {
  return (
    <>
      {/* SECTION 1: Hero Canvas */}
      <Hero />

      {/* SECTION 2: Popular Searches (2-Row 3-Col Worker Categories) */}
      <PopularSearches />

      {/* HORIZONTAL BANNER: Bharat Ke Super Founders (6:57 Documentary Modal) */}
      <SuperFounderBanner />

      {/* SECTION 3: Curtain Reveal Scroll Animation (3 Stacking Interactive Cards) */}
      <CurtainRevealSection />

      {/* SECTION 4: Stats Marquee */}
      <StatsMarqueeSection />

      {/* SECTIONS 5 & 6: Enterprise Partner Wall & ROI Calculator */}
      <EnterpriseAndCalcSections />

      {/* SECTION 7: How It Works (Dual-Persona Interactive Stepper) */}
      <HowItWorksSection />

      {/* SECTIONS 8 & 9: Testimonials & Frequently Asked Questions */}
      <TestimonialsAndFAQSections />

      {/* SECTION 10: App Download CTA */}
      <AppDownloadSection />

      {/* SECTION 11: News & Media Strip */}
      <NewsAndMediaSection />

      {/* FLOATING ACTION WIDGET (Deferred Client-Only) */}
      <FloatingBuilderCTA defaultOpen={false} />
    </>
  );
}
