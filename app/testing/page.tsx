"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

interface StudioTheme {
  /** Base matte studio backdrop wash (tint -> mid tone -> deep shade) */
  wallBase: string;
  /** Softbox light stand spill / diffused key hotspot */
  softboxKey: string;
  /** Subtle secondary rim or softbox stand bounce reflection */
  softboxBounce: string;
  /** Soft natural shadow depth behind subject */
  wallFalloff: string;
  /** Active border highlight matching each card's blue tone */
  activeRingClass: string;
  /** Subtitle color harmonization */
  subtitleTintClass: string;
}

interface LeaderSlide {
  id: string;
  name: string;
  subtitle: string;
  quote: string;
  image: string;
  mode: "cutout" | "cutout-team" | "feathered";
  imageFocusClass: string;
  href: string;
  studio: StudioTheme;
}

const LEADER_SLIDES: LeaderSlide[] = [
  {
    id: "founder",
    name: "Chandrashekhar Mandal",
    subtitle: "FOUNDER & CEO",
    quote:
      "Eliminating roadside labour chowks so every earned rupee reaches the craftsman's bank directly.",
    image: "/images/team/chandrashekhar-mandal-cutout.png",
    mode: "cutout",
    imageFocusClass: "object-contain object-bottom scale-[1.12] -translate-y-2",
    href: "/about-us/leadership",
    studio: {
      // Matte Royal Cobalt: luminous sky-cobalt softbox flare -> rich cobalt -> deep navy
      wallBase: "linear-gradient(155deg, #2B6CE6 0%, #1449B8 46%, #09225C 84%, #040B1F 100%)",
      softboxKey:
        "radial-gradient(ellipse 72% 58% at 28% 22%, rgba(147, 197, 253, 0.56) 0%, rgba(59, 130, 246, 0.22) 48%, transparent 78%)",
      softboxBounce:
        "radial-gradient(ellipse 46% 36% at 80% 18%, rgba(191, 219, 254, 0.22) 0%, transparent 72%)",
      wallFalloff:
        "radial-gradient(ellipse 55% 65% at 72% 62%, rgba(3, 9, 28, 0.44) 0%, transparent 75%)",
      activeRingClass: "border-blue-300/45 ring-1 ring-blue-400/20",
      subtitleTintClass: "text-blue-200/85",
    },
  },
  {
    id: "cto",
    name: "Ankur Gupta",
    subtitle: "CHIEF TECHNOLOGY OFFICER",
    quote:
      "Sub-2 hour biometric Aadhaar eKYC dispatch powering 3.5 Lakh+ verified tradesmen across India.",
    image: "/images/team/ankur-gupta-cutout.png",
    mode: "cutout",
    imageFocusClass: "object-contain object-bottom scale-[1.14] -translate-y-2",
    href: "/about-us/leadership",
    studio: {
      // Matte Indigo-Sapphire: bright periwinkle softbox stand flare on left -> indigo tone -> abyss shade
      wallBase: "linear-gradient(142deg, #4353E8 0%, #232F9E 48%, #101759 84%, #05071E 100%)",
      softboxKey:
        "radial-gradient(ellipse 68% 62% at 20% 20%, rgba(165, 180, 252, 0.54) 0%, rgba(99, 102, 241, 0.24) 48%, transparent 78%)",
      softboxBounce:
        "radial-gradient(ellipse 42% 48% at 76% 34%, rgba(129, 140, 248, 0.18) 0%, transparent 75%)",
      wallFalloff:
        "radial-gradient(ellipse 58% 66% at 68% 64%, rgba(3, 5, 24, 0.48) 0%, transparent 76%)",
      activeRingClass: "border-indigo-300/45 ring-1 ring-indigo-400/20",
      subtitleTintClass: "text-indigo-200/85",
    },
  },
  {
    id: "core-team",
    name: "DLC Field Marshals",
    subtitle: "CORE OPS & ENGINEERING",
    quote:
      "Standing shoulder-to-shoulder at dawn with contractors across 15+ industrial hubs and 6,000+ towns.",
    image: "/images/team/dlc-core-team-cutout.png",
    mode: "cutout-team",
    imageFocusClass: "object-cover object-[86%_58%] scale-[1.52]",
    href: "/about-us/careers",
    studio: {
      // Matte Deep Cerulean-Ocean: overhead center softbox light pool -> deep steel-cerulean -> dark navy
      wallBase: "linear-gradient(168deg, #0D7EC4 0%, #0A4D8C 48%, #062752 84%, #020A1A 100%)",
      softboxKey:
        "radial-gradient(ellipse 76% 54% at 52% 20%, rgba(125, 211, 252, 0.50) 0%, rgba(14, 165, 233, 0.20) 50%, transparent 80%)",
      softboxBounce:
        "radial-gradient(ellipse 44% 40% at 18% 36%, rgba(186, 230, 253, 0.16) 0%, transparent 74%)",
      wallFalloff:
        "radial-gradient(ellipse 62% 58% at 48% 72%, rgba(2, 10, 26, 0.45) 0%, transparent 76%)",
      activeRingClass: "border-sky-300/45 ring-1 ring-sky-400/20",
      subtitleTintClass: "text-sky-200/85",
    },
  },
  {
    id: "enterprise",
    name: "Enterprise Network",
    subtitle: "850+ EPC BUILDERS",
    quote:
      "Powering turnkey megaprojects for 20,000+ general contractors with audit-ready muster compliance.",
    image: "/images/ecosystem/enterprise-epc.webp",
    mode: "feathered",
    imageFocusClass: "object-cover object-[36%_25%]",
    href: "/business",
    studio: {
      // Matte Steel-Blue: soft cool mist hotspot -> slate denim tone -> deep steel shade
      wallBase: "linear-gradient(150deg, #3373C4 0%, #1B427A 48%, #0D2144 85%, #040917 100%)",
      softboxKey:
        "radial-gradient(ellipse 68% 58% at 32% 26%, rgba(191, 219, 254, 0.44) 0%, rgba(59, 130, 246, 0.18) 50%, transparent 78%)",
      softboxBounce:
        "radial-gradient(ellipse 46% 38% at 78% 24%, rgba(147, 197, 253, 0.16) 0%, transparent 72%)",
      wallFalloff:
        "radial-gradient(ellipse 58% 62% at 70% 66%, rgba(3, 8, 22, 0.48) 0%, transparent 76%)",
      activeRingClass: "border-blue-200/40 ring-1 ring-blue-300/15",
      subtitleTintClass: "text-slate-200/85",
    },
  },
  {
    id: "dignity",
    name: "Shramik Welfare",
    subtitle: "ZERO MIDDLEMAN · DBT",
    quote:
      "Statutory ESIC medical care, ₹5 Lakh accident cover, and direct bank settlements for site artisans.",
    image: "/images/craftsman_cutout.png",
    mode: "cutout",
    imageFocusClass: "object-contain object-bottom scale-[1.12] -translate-y-2",
    href: "/worker",
    studio: {
      // Matte Electric Azure: bright cyan-azure softbox on right -> saturated azure -> deep ocean shade
      wallBase: "linear-gradient(162deg, #1692E6 0%, #0C56A8 48%, #062A5E 84%, #020C1F 100%)",
      softboxKey:
        "radial-gradient(ellipse 70% 58% at 74% 22%, rgba(165, 243, 252, 0.52) 0%, rgba(56, 189, 248, 0.22) 48%, transparent 78%)",
      softboxBounce:
        "radial-gradient(ellipse 40% 42% at 22% 30%, rgba(125, 211, 252, 0.18) 0%, transparent 74%)",
      wallFalloff:
        "radial-gradient(ellipse 56% 64% at 30% 66%, rgba(2, 10, 28, 0.46) 0%, transparent 76%)",
      activeRingClass: "border-cyan-300/45 ring-1 ring-cyan-400/20",
      subtitleTintClass: "text-cyan-200/85",
    },
  },
  {
    id: "future",
    name: "Digital Bharat",
    subtitle: "ONE NATION · ONE CHOWK",
    quote:
      "Building India's AI workforce exchange for 5 Crore+ construction builders, supervisors, and craftsmen.",
    image: "/images/ecosystem/contractor-builder.webp",
    mode: "feathered",
    imageFocusClass: "object-cover object-[42%_22%]",
    href: "/about-us",
    studio: {
      // Matte Deep Ultramarine: crisp upper-right softbox glow -> ultramarine tone -> nocturnal shade
      wallBase: "linear-gradient(148deg, #345BE0 0%, #1C3596 48%, #0D1852 84%, #03061A 100%)",
      softboxKey:
        "radial-gradient(ellipse 68% 60% at 70% 20%, rgba(147, 197, 253, 0.48) 0%, rgba(79, 70, 229, 0.22) 48%, transparent 78%)",
      softboxBounce:
        "radial-gradient(ellipse 46% 36% at 24% 34%, rgba(199, 210, 254, 0.14) 0%, transparent 72%)",
      wallFalloff:
        "radial-gradient(ellipse 58% 64% at 32% 66%, rgba(2, 5, 22, 0.48) 0%, transparent 76%)",
      activeRingClass: "border-blue-300/45 ring-1 ring-indigo-400/20",
      subtitleTintClass: "text-blue-200/85",
    },
  },
];

/**
 * Pure photographic cyclorama backdrop with softbox diffusion spill, secondary rim bounce,
 * opposing wall falloff shadow, and subtle matte studio paper grain (zero harsh vector patterns).
 */
function StudioCycloramaBackdrop({ studio }: { studio: StudioTheme }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* 1. Matte Tonal Studio Wash */}
      <div className="absolute inset-0" style={{ background: studio.wallBase }} />

      {/* 2. Angled Softbox Light Stand Diffusion */}
      <div
        className="absolute -inset-6 blur-2xl"
        style={{ background: studio.softboxKey }}
      />

      {/* 3. Secondary Softbox Bounce Edge */}
      <div
        className="absolute inset-0 blur-xl"
        style={{ background: studio.softboxBounce }}
      />

      {/* 4. Subtle Wall Depth Shadow Falloff */}
      <div
        className="absolute inset-0 blur-2xl"
        style={{ background: studio.wallFalloff }}
      />

      {/* 5. Gentle Overhead Diffuser Feather (Softens Top Studio Seam) */}
      <div
        className="absolute -top-10 left-1/2 -translate-x-1/2 w-[120%] h-28 blur-3xl opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,255,255,0.45) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}

/** Geometric placement styles for each circular slot relative to the centered slide (-2..+2). */
function getSlotStyle(offset: number): {
  transform: string;
  zIndex: number;
  opacity: number;
  isHidden: boolean;
} {
  if (offset === 0) {
    return {
      transform: "translateX(0px) translateY(-50%) scale(1)",
      zIndex: 30,
      opacity: 1,
      isHidden: false,
    };
  }
  if (Math.abs(offset) === 1) {
    const dir = offset > 0 ? 1 : -1;
    return {
      transform: `translateX(${dir * 275}px) translateY(-50%) scale(0.88)`,
      zIndex: 20,
      opacity: 0.94,
      isHidden: false,
    };
  }
  if (Math.abs(offset) === 2) {
    const dir = offset > 0 ? 1 : -1;
    return {
      transform: `translateX(${dir * 515}px) translateY(-50%) scale(0.76)`,
      zIndex: 10,
      opacity: 0.68,
      isHidden: false,
    };
  }
  const dir = offset > 0 ? 1 : -1;
  return {
    transform: `translateX(${dir * 700}px) translateY(-50%) scale(0.66)`,
    zIndex: 1,
    opacity: 0,
    isHidden: true,
  };
}

/** Computes wrapped shortest signed offset on a circular deck so both ends fan symmetrically. */
function getWrappedOffset(index: number, activeIndex: number, length: number): number {
  let diff = index - activeIndex;
  const half = Math.floor(length / 2);
  if (diff > half) diff -= length;
  if (diff < -half) diff += length;
  return diff;
}

/** Crisp white DLC twin-person mark anchored top-right inside every portrait card. */
function CardCornerLogo() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="w-7 h-7 sm:w-8 sm:h-8 text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
    >
      <circle cx="11.5" cy="9.5" r="3" fill="currentColor" />
      <circle cx="24.5" cy="9.5" r="3" fill="currentColor" />
      <path
        d="M6.5 14.5 C6.5 20.5, 11 26.5, 17 28 V16.5 C17 15.2, 15.8 14.5, 14.5 14.5 H6.5 Z"
        fill="currentColor"
      />
      <path
        d="M29.5 14.5 C29.5 20.5, 25 26.5, 19 28 V16.5 C19 15.2, 20.2 14.5, 21.5 14.5 H29.5 Z"
        fill="currentColor"
        fillOpacity="0.88"
      />
    </svg>
  );
}

export default function TestingPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + LEADER_SLIDES.length) % LEADER_SLIDES.length);
  }, []);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % LEADER_SLIDES.length);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [prevSlide, nextSlide]);

  const activeLeader = LEADER_SLIDES[activeIndex];

  return (
    <main className="w-full min-h-screen bg-[#02050B] text-white flex flex-col justify-center overflow-x-clip py-14 sm:py-20">
      {/* Header */}
      <header className="max-w-4xl mx-auto px-4 sm:px-8 text-center mb-10 sm:mb-12">
        <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.12] text-white">
          The{" "}
          <span className="font-serif italic font-semibold text-[#3B82F6]">
            Industry Visionaries
          </span>{" "}
          Behind DLC
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-300/90 max-w-2xl mx-auto">
          Meet the leadership, field architects, and execution stack powering India&apos;s organized
          construction workforce.
        </p>
      </header>

      {/* Center-Stage Perspective Fan Carousel */}
      <section
        aria-label="Leadership and Core Architects Showcase"
        className="relative w-full max-w-[1440px] mx-auto px-4"
        onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStartX === null) return;
          const delta = e.changedTouches[0].clientX - touchStartX;
          if (delta > 45) prevSlide();
          else if (delta < -45) nextSlide();
          setTouchStartX(null);
        }}
      >
        <div className="relative h-[400px] sm:h-[460px] flex items-center justify-center">
          {LEADER_SLIDES.map((slide, idx) => {
            const offset = getWrappedOffset(idx, activeIndex, LEADER_SLIDES.length);
            const slot = getSlotStyle(offset);
            const isCenter = offset === 0;

            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${slide.name} — ${slide.subtitle}`}
                aria-hidden={slot.isHidden}
                onClick={() => {
                  if (!isCenter) setActiveIndex(idx);
                }}
                style={{
                  transform: slot.transform,
                  zIndex: slot.zIndex,
                  opacity: slot.opacity,
                }}
                className={`absolute top-1/2 w-[265px] sm:w-[310px] h-[380px] sm:h-[440px] rounded-[24px] sm:rounded-[28px] overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_26px_64px_rgba(0,0,0,0.8)] border ${
                  isCenter
                    ? `${slide.studio.activeRingClass} cursor-default`
                    : "border-white/10 hover:border-blue-400/35 cursor-pointer"
                }`}
              >
                {/* Smooth Studio Cyclorama Tint/Tone/Shade + Softbox Bounce */}
                <StudioCycloramaBackdrop studio={slide.studio} />

                {/* Top-Right Brand Mark */}
                <div className="absolute top-4 right-4 z-20">
                  <CardCornerLogo />
                </div>

                {/* Portrait / Cutout */}
                <div
                  className={`relative w-full h-full z-10 ${
                    slide.mode === "cutout" ? "pt-6 px-2" : "pt-0 px-0"
                  }`}
                  style={
                    slide.mode === "feathered"
                      ? {
                          WebkitMaskImage:
                            "radial-gradient(ellipse 76% 68% at 50% 48%, black 38%, rgba(0,0,0,0.65) 64%, transparent 94%)",
                          maskImage:
                            "radial-gradient(ellipse 76% 68% at 50% 48%, black 38%, rgba(0,0,0,0.65) 64%, transparent 94%)",
                        }
                      : undefined
                  }
                >
                  <Image
                    src={slide.image}
                    alt={slide.name}
                    fill
                    sizes="(max-width: 640px) 265px, 310px"
                    className={`${slide.imageFocusClass} drop-shadow-[0_18px_32px_rgba(0,0,0,0.58)]`}
                  />
                </div>

                {/* Deep Bottom Scrim + Clean Crisp Name/Subtitle */}
                <div className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#02050B] via-[#02050B]/88 to-transparent z-20 flex flex-col justify-end items-center pb-5 px-4 text-center">
                  <h2 className="text-[19px] sm:text-[22px] font-black uppercase tracking-tight text-white leading-tight">
                    {slide.name}
                  </h2>
                  <p
                    className={`mt-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.34em] ${slide.studio.subtitleTintClass}`}
                  >
                    {slide.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Circular Prev / Next Controls + Caption */}
        <div className="mt-6 flex flex-col items-center gap-4">
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous team card"
              className="w-10 h-10 rounded-full border border-white/25 bg-white/5 hover:bg-[#0C59D4] hover:border-[#0C59D4] text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next team card"
              className="w-10 h-10 rounded-full border border-white/25 bg-white/5 hover:bg-[#0C59D4] hover:border-[#0C59D4] text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="max-w-xl text-center px-4">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{activeLeader.quote}</p>
            <Link
              href={activeLeader.href}
              className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-[#60A5FA] hover:text-blue-300 transition-colors"
            >
              <span>Explore {activeLeader.name}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
