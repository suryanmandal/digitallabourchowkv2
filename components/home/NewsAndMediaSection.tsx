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

export default function NewsAndMediaWrapper() {
  return <NewsAndMediaSection />;
}

// SECTION 9: NEWS & MEDIA STRIP (3D Tilted Perspective Carousel)
// =============================================================================
interface NewsMediaItem {
  id: number;
  outlet: string;
  tag: string;
  displayTitle: string;
  subtitle: string;
  summary: string;
  image: string;
  link: string;
  isVideo?: boolean;
}

const NEWS_MEDIA_ITEMS: NewsMediaItem[] = [
  {
    id: 1,
    outlet: "Amazon MX Player",
    tag: "OTT Documentary",
    displayTitle: "SUPER FOUNDERS",
    subtitle: "Bharat Ke Super Founders",
    summary: "National documentary showcasing how DLC digitally connects over 3.5 Lakh craftsmen with India's building boom.",
    image: "/images/super-founder-banner.webp",
    link: "https://www.mxplayer.in",
    isVideo: true,
  },
  {
    id: 2,
    outlet: "Hitachi India & KSUM",
    tag: "National Innovation Challenge",
    displayTitle: "HITACHI WINNER",
    subtitle: "National Challenge Winner",
    summary: "Awarded ₹30 Lakh Winner prize for pioneering digital formalization of construction labor logistics across India.",
    image: "/images/for-collaboration/recognitions/recog-4.webp",
    link: "https://www.thehindubusinessline.com/info-tech/fuselage-goudrika-win-hitachi-national-innovation-challenge/article65419369.ece",
  },
  {
    id: 3,
    outlet: "NAREDCO",
    tag: "Best Startup Award",
    displayTitle: "NAREDCO 2023",
    subtitle: "Best Construction Startup",
    summary: "Honored by the National Real Estate Development Council for exceptional innovation in verified manpower deployment.",
    image: "/images/for-collaboration/recognitions/recog-3.webp",
    link: "/awards-recognition",
  },
  {
    id: 4,
    outlet: "Republic TV",
    tag: "TV Broadcast",
    displayTitle: "REPUBLIC TV",
    subtitle: "Prime-Time Special Report",
    summary: "Prime-time national feature on how Digital Labour Chowk eliminates exploitative middleman cuts for roadside mistris.",
    image: "/images/for-collaboration/recognitions/recog-7.webp",
    link: "https://www.youtube.com/watch?v=7DRf-AvizO4",
    isVideo: true,
  },
  {
    id: 5,
    outlet: "Startup India & DPIIT",
    tag: "National Recognition",
    displayTitle: "STARTUP INDIA",
    subtitle: "Govt of India Felicitation",
    summary: "Recognized as a benchmark social impact enterprise transforming blue-collar livelihoods and banking inclusion.",
    image: "/images/for-collaboration/recognitions/recog-1.webp",
    link: "/media-coverage",
  },
  {
    id: 6,
    outlet: "Ministry of MSME",
    tag: "Champion of Impact",
    displayTitle: "MSME CHAMPION",
    subtitle: "Grassroots Wage Security Honor",
    summary: "Honored for enabling direct bank payments (DBT) and free ₹5 Lakh accident insurance for site artisans.",
    image: "/images/for-collaboration/recognitions/recog-2.webp",
    link: "/awards-recognition",
  },
  {
    id: 7,
    outlet: "STPI & IT Ministry",
    tag: "IT Sector Breakthrough",
    displayTitle: "TECH INITIATIVE",
    subtitle: "Best Startup in IT Sector",
    summary: "Recognizing AI-driven trade matching and biometric geo-fenced attendance across Tier 1 and Tier 2 cities.",
    image: "/images/for-collaboration/recognitions/recog-5.webp",
    link: "/awards-recognition",
  },
  {
    id: 8,
    outlet: "TiE Global Summit",
    tag: "Global Showcase",
    displayTitle: "TIE GLOBAL",
    subtitle: "Tech-For-Good Showcase",
    summary: "Showcased at the TiE Global Summit as an exemplary platform scaling formal employment for unorganized workers.",
    image: "/images/for-collaboration/recognitions/recog-6.webp",
    link: "/awards-recognition",
  },
];

export function NewsAndMediaSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [cardStep, setCardStep] = useState(313);

  // Dynamic step sizing based on responsive breakpoints (zoomed-out proportions)
  useEffect(() => {
    const updateStep = () => {
      if (window.innerWidth < 640) {
        setCardStep(230); // 210px width + 20px gap
      } else if (window.innerWidth < 1024) {
        setCardStep(274); // 250px width + 24px gap
      } else {
        setCardStep(313); // 285px width + 28px gap
      }
    };
    updateStep();
    window.addEventListener("resize", updateStep);
    return () => window.removeEventListener("resize", updateStep);
  }, []);

  const total = NEWS_MEDIA_ITEMS.length;

  const nextSlide = () => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  };

  const prevSlide = () => {
    setIsTransitioning(true);
    if (currentIndex <= 0) {
      setIsTransitioning(false);
      setCurrentIndex(total);
      setTimeout(() => {
        setIsTransitioning(true);
        setCurrentIndex(total - 1);
      }, 50);
    } else {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  // Seamless infinite loop handler on transition finish
  const handleTransitionEnd = () => {
    if (currentIndex >= total) {
      setIsTransitioning(false);
      setCurrentIndex(currentIndex % total);
    }
  };

  // Re-enable smooth transitions after silent index reset
  useEffect(() => {
    if (!isTransitioning) {
      const timer = setTimeout(() => {
        setIsTransitioning(true);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isTransitioning]);

  // Continuous automated move (slides automatically every 3 seconds)
  useEffect(() => {
    if (isDragging) return;
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setCurrentIndex((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, [isDragging]);

  // Mouse & Touch Drag Event Handlers
  const handleDragStart = (clientX: number) => {
    setIsDragging(true);
    setStartX(clientX);
    setDragOffset(0);
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging) return;
    const delta = clientX - startX;
    setDragOffset(delta);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragOffset < -40) {
      nextSlide();
    } else if (dragOffset > 40) {
      prevSlide();
    }
    setDragOffset(0);
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > 30) {
      if (e.deltaX > 0) nextSlide();
      else prevSlide();
    }
  };

  return (
    <section
      className="cv-auto w-full bg-white text-slate-900 py-16 sm:py-20 lg:py-24 border-t border-slate-200/90 relative overflow-hidden select-none"
    >
      {/* Subtle radial ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[450px] bg-[radial-gradient(ellipse_50%_50%_at_50%_0%,rgba(147,51,234,0.06),transparent_70%)] pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center mb-6 sm:mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs sm:text-[13px] font-bold uppercase tracking-wider shadow-sm mb-3.5">
          <Award className="w-3.5 h-3.5 text-purple-600" />
          <span>DLC IN THE NEWS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
          Recognized Across National Media
        </h2>
        <p className="mt-3.5 text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto">
          Covered by leading national broadcasts, newspapers, and streaming documentaries for modernizing India’s construction workforce.
        </p>
      </div>

      {/* Straight Horizontal Carousel Track Viewport */}
      <div
        className="relative w-full overflow-hidden py-6 sm:py-8 cursor-grab active:cursor-grabbing"
        onMouseDown={(e) => handleDragStart(e.clientX)}
        onMouseMove={(e) => handleDragMove(e.clientX)}
        onMouseUp={handleDragEnd}
        onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
        onTouchEnd={handleDragEnd}
        onWheel={handleWheel}
      >
        {/* Straight Horizontal Track Wrapper */}
        <div className="w-full">
          <div
            className={`flex items-start gap-5 sm:gap-6 lg:gap-7 px-4 sm:px-8 ${
              isDragging || !isTransitioning
                ? "transition-none"
                : "transition-transform duration-700 ease-out"
            }`}
            style={{
              transform: `translateX(calc(-${currentIndex * cardStep}px + ${dragOffset}px))`,
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {/* Render 3 duplicate sets of items for seamless infinite forward looping */}
            {[...NEWS_MEDIA_ITEMS, ...NEWS_MEDIA_ITEMS, ...NEWS_MEDIA_ITEMS].map((card, idx) => (
              <div
                key={`${card.id}-${idx}`}
                className="w-[210px] sm:w-[250px] lg:w-[285px] shrink-0 group/card cursor-pointer"
                onClick={() => {
                  if (card.link.startsWith("http")) {
                    window.open(card.link, "_blank", "noopener,noreferrer");
                  }
                }}
              >
                {/* Image Container with Rounded Corners & Elegant Elevated Shadow */}
                <div className="relative w-full aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/90 group-hover/card:border-purple-400 group-hover/card:ring-2 group-hover/card:ring-purple-400/20 shadow-[0_10px_25px_rgba(0,0,0,0.1)] group-hover/card:shadow-[0_18px_35px_rgba(147,51,234,0.18)] transition-all duration-500">
                  <Image
                    src={card.image}
                    alt={card.displayTitle}
                    fill
                    sizes="(max-width: 640px) 210px, (max-width: 1024px) 250px, 285px"
                    className="object-cover group-hover/card:scale-105 transition-transform duration-700 select-none pointer-events-none"
                  />

                  {/* Gradient Scrim for Legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                  {/* Top Floating Outlet Badge */}
                  <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
                    <span>{card.outlet}</span>
                  </div>

                  {/* Play Indicator for Video Stories */}
                  {card.isVideo && (
                    <div className="absolute bottom-3.5 right-3.5 z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-red-600/95 text-white flex items-center justify-center shadow-lg group-hover/card:scale-110 transition-transform">
                      <Play className="w-4 h-4 fill-white translate-x-0.5" />
                    </div>
                  )}

                  {/* External Link Icon on Hover */}
                  <div className="absolute top-3.5 right-3.5 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                </div>

                {/* Typography Below Card */}
                <div className="mt-3.5 px-1">
                  <div className="text-xs sm:text-sm lg:text-[15px] font-black tracking-[0.2em] text-slate-900 uppercase truncate group-hover/card:text-purple-600 transition-colors">
                    {card.displayTitle}
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-bold tracking-wider text-slate-500 uppercase mt-0.5 truncate">
                    {card.subtitle}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Level Floating Circular Navigation Buttons */}
        <div className="absolute top-1/2 -translate-y-1/2 left-3 sm:left-6 z-30 pointer-events-auto">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevSlide();
            }}
            className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/95 hover:bg-white text-slate-800 hover:text-purple-600 border border-slate-200/90 shadow-[0_8px_25px_rgba(0,0,0,0.12)] backdrop-blur-md flex items-center justify-center transition-all active:scale-95 group/btn focus:outline-none"
            aria-label="Previous Media Story"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover/btn:-translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="absolute top-1/2 -translate-y-1/2 right-3 sm:right-6 z-30 pointer-events-auto">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextSlide();
            }}
            className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/95 hover:bg-white text-slate-800 hover:text-purple-600 border border-slate-200/90 shadow-[0_8px_25px_rgba(0,0,0,0.12)] backdrop-blur-md flex items-center justify-center transition-all active:scale-95 group/btn focus:outline-none"
            aria-label="Next Media Story"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover/btn:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Slide Pagination Pill & Explore CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 sm:pt-8 border-t border-slate-200">
        {/* Pagination Dots */}
        <div className="flex items-center gap-2">
          {NEWS_MEDIA_ITEMS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentIndex % total === idx
                  ? "w-8 bg-purple-600"
                  : "w-2 bg-slate-200 hover:bg-slate-300"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Explore All Media CTA */}
        <Link
          href="/media-coverage"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-purple-700 text-white font-extrabold text-xs uppercase tracking-wider transition-all duration-300 shadow-md shadow-slate-900/10 active:scale-95"
        >
          <span>Explore All 25+ Media Features</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}

// =============================================================================
// SECTION 10: QUICK ENTERPRISE LEAD CAPTURE (Pre-Footer Dispatch Box)
// =============================================================================
export function QuickLeadCapture() {
  const [selectedTrade, setSelectedTrade] = useState("Mason");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const trades = [
    "Mason",
    "Carpenter",
    "Painter",
    "Electrician",
    "Plumber",
    "Bar Bender",
    "Helper",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    setSubmitted(true);
  };

  return (
    <section className="w-full bg-[#FAFAFC] py-16 sm:py-24 border-t border-slate-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="rounded-3xl sm:rounded-[2.5rem] bg-black p-8 sm:p-12 lg:p-14 text-white shadow-2xl border border-neutral-800/90 relative overflow-hidden">
          
          <div className="max-w-2xl mb-8">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-blue-300 border border-white/15 text-xs font-bold uppercase tracking-wider mb-3">
              <PhoneCall className="w-3.5 h-3.5 text-blue-400" />
              <span>Priority Workforce Dispatch</span>
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
              Need Verified Construction Workforce On-Site Tomorrow?
            </h2>

            <p className="mt-3 text-sm sm:text-base text-neutral-400 leading-relaxed font-normal">
              Post your manpower requirements in 60 seconds. Our site coordinator will call you back within 15 minutes with verified tradesmen availability.
            </p>
          </div>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-extrabold text-sm sm:text-base flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
              <span>Requirement received! Our site mobilization team will call you within 15 minutes.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Trade Chips */}
              <div>
                <label className="text-xs font-extrabold text-neutral-300 uppercase tracking-wider block mb-2.5">
                  Select Required Trade:
                </label>
                <div className="flex flex-wrap gap-2">
                  {trades.map((trade) => (
                    <button
                      type="button"
                      key={trade}
                      onClick={() => setSelectedTrade(trade)}
                      className={`px-3 sm:px-4 py-1.5 rounded-xl text-xs font-extrabold border transition-all ${
                        selectedTrade === trade
                          ? "bg-[#D4A017] text-white border-[#D4A017] shadow-sm shadow-amber-600/30"
                          : "bg-[#111113] text-neutral-300 border-white/10 hover:bg-neutral-900 hover:text-white"
                      }`}
                    >
                      {trade}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Fields Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-neutral-300 block mb-1.5">
                    Your Mobile Number:
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#111113] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#2120EA] font-medium transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-neutral-300 block mb-1.5">
                    City / Site Location:
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Noida, Gurgaon, Pune"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#111113] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#2120EA] font-medium transition-colors"
                  />
                </div>

                <div className="sm:col-span-2 lg:col-span-1 flex items-end">
                  <button
                    type="submit"
                    className="w-full py-3 px-6 rounded-xl bg-[#2120EA] hover:bg-[#1A1ABB] text-white font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-[#2120EA]/30 transition-all flex items-center justify-center gap-2 transform active:scale-98 cursor-pointer"
                  >
                    <span>Request Callback (15m)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-[11px] text-neutral-400 pt-2 font-medium">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  100% Aadhaar KYC Verified
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  2-Hour Matching SLA
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  0% Middleman Cut
                </span>
              </div>
            </form>
          )}

        </div>

      </div>
    </section>
  );
}

// =============================================================================
// MAIN HOME PAGE CONTENT COMPONENT (Clubbing All Landing Sections)
