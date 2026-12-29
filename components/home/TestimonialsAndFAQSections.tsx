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

export default function TestimonialsAndFAQSections() {
  return (
    <>
      <TestimonialsSection />
      <HomeFAQSection />
    </>
  );
}

interface TestimonialCard {
  id: number;
  text: string;
  name: string;
  role: string;
  company: string;
  location: string;
  rating: number;
  avatarBg: string;
  avatarText: string;
  avatarImage?: string;
}

const TESTIMONIALS_DATA: TestimonialCard[] = [
  {
    id: 1,
    text: "Digital Labour Chowk has made it much easier for us to find skilled workers whenever we need them. The process is simple, quick, and saves our site team a lot of time.",
    name: "Rajesh Kumar",
    role: "Project Manager",
    company: "Godrej Construction",
    location: "Mumbai",
    rating: 5,
    avatarBg: "bg-gradient-to-tr from-blue-600 to-indigo-500",
    avatarText: "RK",
    avatarImage: "/images/testimonials/rajesh-kumar.jpg",
  },
  {
    id: 2,
    text: "Earlier, finding reliable workers for urgent requirements was a major challenge. With Digital Labour Chowk, we can post our requirements and connect with workers much faster.",
    name: "Amit Sharma",
    role: "Contractor",
    company: "Sharma Builders & Infra",
    location: "Delhi NCR",
    rating: 5,
    avatarBg: "bg-gradient-to-tr from-amber-600 to-orange-500",
    avatarText: "AS",
    avatarImage: "/images/testimonials/amit-sharma.jpg",
  },
  {
    id: 3,
    text: "Managing manpower at multiple project sites has become easier with Digital Labour Chowk. We get access to workers based on our requirements, which helps us keep projects moving.",
    name: "Sandeep Verma",
    role: "Site Supervisor",
    company: "L&T Construction Site",
    location: "Bengaluru",
    rating: 5,
    avatarBg: "bg-gradient-to-tr from-emerald-600 to-teal-500",
    avatarText: "SV",
    avatarImage: "/images/testimonials/sandeep-verma.jpg",
  },
  {
    id: 4,
    text: "We mobilized over 120 shuttering carpenters across 3 locations in Pune within 48 hours. DLC has completely digitized what used to be a frustrating informal process.",
    name: "Vikram Malhotra",
    role: "Lead Infrastructure Contractor",
    company: "Malhotra Infra Projects",
    location: "Pune",
    rating: 5,
    avatarBg: "bg-gradient-to-tr from-purple-600 to-pink-500",
    avatarText: "VM",
    avatarImage: "/images/testimonials/vikram-malhotra.jpg",
  },
  {
    id: 5,
    text: "Before DLC, I stood at physical labour chowks for days waiting for jobs. Now, verified contractors call me directly on my phone with transparent wage rates. It changed my life.",
    name: "Mohan Lal",
    role: "Master Mason (Rajmistri)",
    company: "Independent Tradesman",
    location: "Jaipur",
    rating: 5,
    avatarBg: "bg-gradient-to-tr from-cyan-600 to-blue-500",
    avatarText: "ML",
    avatarImage: "/images/testimonials/mohan-lal.jpg",
  },
  {
    id: 6,
    text: "The worker verification and skill ratings make hiring fearless. Our project quality improved dramatically because we get genuine craftsmen who take pride in their work.",
    name: "Pooja Hegde",
    role: "Senior Civil Engineer",
    company: "Sobha Developers",
    location: "Hyderabad",
    rating: 5,
    avatarBg: "bg-gradient-to-tr from-rose-600 to-red-500",
    avatarText: "PH",
    avatarImage: "/images/testimonials/pooja-hegde.jpg",
  },
  {
    id: 7,
    text: "Payment disputes and attendance bottlenecks used to derail site timelines. DLC's streamlined workforce allocation gives us full transparency from day one.",
    name: "Dinesh Patel",
    role: "Commercial Project Lead",
    company: "Kalpataru Construction",
    location: "Ahmedabad",
    rating: 5,
    avatarBg: "bg-gradient-to-tr from-yellow-600 to-amber-500",
    avatarText: "DP",
    avatarImage: "/images/testimonials/dinesh-patel.jpg",
  },
  {
    id: 8,
    text: "Getting certified bar benders and electricians during monsoon season was nearly impossible. DLC's deep network delivered 45 workers on-site overnight.",
    name: "Sunil Yadav",
    role: "Regional Procurement Head",
    company: "BSES Infrastructure",
    location: "Noida",
    rating: 5,
    avatarBg: "bg-gradient-to-tr from-blue-700 to-indigo-700",
    avatarText: "SY",
    avatarImage: "/images/testimonials/sunil-yadav.jpg",
  },
  {
    id: 9,
    text: "DLC isn't just an app; it's the financial backbone for the Indian construction workforce. As a sub-contractor, it's my first stop every single morning.",
    name: "Karanbir Singh",
    role: "Structural Contractor",
    company: "Punjab Highway Works",
    location: "Chandigarh",
    rating: 5,
    avatarBg: "bg-gradient-to-tr from-emerald-700 to-green-600",
    avatarText: "KS",
    avatarImage: "/images/testimonials/karanbir-singh.jpg",
  },
];

// SECTION 8: TESTIMONIALS (Split Section with Auto-Carousel & Touch/Drag Swipe)
// =============================================================================
export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const totalCards = TESTIMONIALS_DATA.length;

  // Interactive Horizontal Drag / Touch Swipe State
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const dragStartY = useRef<number | null>(null);
  const isHorizontalSwipe = useRef<boolean | null>(null);
  const wheelLock = useRef<boolean>(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, totalCards - visibleCount);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  // Drag / Touch gesture handlers for horizontal swiping
  const handleDragStart = (clientX: number, clientY: number) => {
    setIsDragging(true);
    dragStartX.current = clientX;
    dragStartY.current = clientY;
    isHorizontalSwipe.current = null;
    setDragOffset(0);
  };

  const handleDragMove = (clientX: number, clientY: number) => {
    if (!isDragging || dragStartX.current === null || dragStartY.current === null) return;
    const deltaX = clientX - dragStartX.current;
    const deltaY = clientY - dragStartY.current;

    if (isHorizontalSwipe.current === null) {
      if (Math.abs(deltaX) > 6 || Math.abs(deltaY) > 6) {
        isHorizontalSwipe.current = Math.abs(deltaX) > Math.abs(deltaY);
      }
    }

    if (isHorizontalSwipe.current) {
      setDragOffset(deltaX);
    }
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const threshold = 40;
    if (dragOffset < -threshold) {
      nextSlide();
    } else if (dragOffset > threshold) {
      prevSlide();
    }

    setDragOffset(0);
    dragStartX.current = null;
    dragStartY.current = null;
    isHorizontalSwipe.current = null;
  };

  // Two-finger trackpad horizontal wheel listener
  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 20) {
      if (!wheelLock.current) {
        wheelLock.current = true;
        if (e.deltaX > 0) {
          nextSlide();
        } else {
          prevSlide();
        }
        setTimeout(() => {
          wheelLock.current = false;
        }, 500);
      }
    }
  };

  // Auto-slide every 5.5s (pauses while actively swiping/dragging)
  useEffect(() => {
    if (isDragging) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5500);

    return () => clearInterval(interval);
  }, [maxIndex, isDragging]);

  return (
    <section className="cv-auto w-full bg-[#FAFAFC] py-12 sm:py-16 border-t border-slate-200/80 overflow-hidden">
      {/* TESTIMONIALS SPLIT-SECTION LAYOUT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* LEFT FIXED BLOCK: Dark Blue Signature DLC Color */}
          <div className="lg:col-span-4 bg-[#2120EA] rounded-3xl p-8 sm:p-10 text-white flex flex-col justify-between shadow-xl relative overflow-hidden min-h-[400px] lg:h-[405px]">
            <div className="absolute -right-8 -bottom-8 text-white/10 pointer-events-none select-none">
              <Quote className="w-48 h-48 sm:w-56 sm:h-56 stroke-[1]" />
            </div>

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center mb-6 shadow-inner">
                <Quote className="w-6 h-6 text-white" />
              </div>

              <span className="text-xs font-bold text-blue-200 uppercase tracking-widest block mb-2">
                Real Stories From The Ground
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black tracking-tight text-white leading-[1.12]">
                Voices from <br /> the Community
              </h2>

              <p className="mt-4 text-blue-100/90 text-sm sm:text-base leading-relaxed">
                Hear how contractors, project heads, and skilled craftsmen across India build faster and hire smarter with Digital Labour Chowk.
              </p>
            </div>

            {/* Centered Left/Right Navigation Arrows Inside Left Block */}
            <div className="relative z-10 pt-6 border-t border-white/20 flex items-center justify-center gap-4">
              <button
                onClick={prevSlide}
                className="w-11 h-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#2120EA] border border-white/30 flex items-center justify-center transition-all duration-200 active:scale-95 shadow-md focus:outline-none"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex gap-1.5 items-center px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-xs border border-white/20">
                {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentIndex === idx ? "w-6 bg-white" : "w-2 bg-white/40 hover:bg-white/70"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="w-11 h-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#2120EA] border border-white/30 flex items-center justify-center transition-all duration-200 active:scale-95 shadow-md focus:outline-none"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* RIGHT CAROUSEL (Review Cards Container with Touch Swipe, Mouse Drag, & Horizontal Wheel) */}
          <div
            className="lg:col-span-8 flex flex-col justify-center overflow-hidden cursor-grab active:cursor-grabbing select-none"
            onWheel={handleWheel}
            onMouseDown={(e) => handleDragStart(e.clientX, e.clientY)}
            onMouseMove={(e) => handleDragMove(e.clientX, e.clientY)}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
            onTouchStart={(e) => handleDragStart(e.touches[0].clientX, e.touches[0].clientY)}
            onTouchMove={(e) => handleDragMove(e.touches[0].clientX, e.touches[0].clientY)}
            onTouchEnd={handleDragEnd}
          >
            <div className="relative w-full overflow-hidden">
              <div
                className={`flex ${isDragging ? "transition-none" : "transition-transform duration-500 ease-out"}`}
                style={{
                  transform: `translateX(calc(-${currentIndex * (100 / visibleCount)}% + ${dragOffset}px))`,
                }}
              >
                {TESTIMONIALS_DATA.map((card) => (
                  <div
                    key={card.id}
                    className="flex-shrink-0 px-2 sm:px-3"
                    style={{ width: `${100 / visibleCount}%` }}
                  >
                    <div className="flex flex-col items-center h-full">
                      {/* Speech Bubble Container with Downward Pointer - Exact Uniform Height */}
                      <div className="relative w-full bg-white rounded-3xl p-6 sm:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-slate-200/80 flex flex-col justify-between h-[270px] sm:h-[280px]">
                        <div className="flex text-amber-400 mb-2 gap-0.5 shrink-0">
                          {[...Array(card.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                          ))}
                        </div>

                        <div className="flex-1 flex items-center justify-center my-auto overflow-hidden">
                          <p className="text-slate-700 text-sm sm:text-[14px] leading-relaxed italic line-clamp-6">
                            "{card.text}"
                          </p>
                        </div>

                        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 pt-2.5 border-t border-slate-100 shrink-0 mt-auto">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                          <span>Verified Review • {card.location}</span>
                        </div>

                        {/* Downward Speech Bubble Pointer */}
                        <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-5 h-5 bg-white border-r border-b border-slate-200/80 rotate-45 z-10" />
                      </div>

                      {/* Author Profile Information - Exact Uniform Height & Alignment */}
                      <div className="mt-5 flex flex-col items-center text-center h-[110px] justify-start w-full px-2">
                        <div
                          className={`relative w-12 h-12 rounded-full overflow-hidden ${card.avatarBg} text-white font-extrabold text-sm flex items-center justify-center shadow-md ring-2 ring-white shrink-0`}
                        >
                          {card.avatarImage ? (
                            <Image
                              src={card.avatarImage}
                              alt={card.name}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          ) : (
                            card.avatarText
                          )}
                        </div>

                        <span className="mt-2.5 text-base font-extrabold text-slate-900 tracking-tight leading-tight truncate max-w-full">
                          {card.name}
                        </span>

                        <span className="text-xs font-bold text-[#2120EA] mt-0.5 truncate max-w-full">
                          {card.role}
                        </span>

                        <span className="text-[11px] font-medium text-slate-500 truncate max-w-full">
                          {card.company}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// =============================================================================
// PRESERVED: ORIGINAL 3D PHONE MODEL (Kept for future reuse or alternate views)
// =============================================================================

// SECTION 9: FREQUENTLY ASKED QUESTIONS (Compact 4-Item FAQ Accordion)
// =============================================================================
const FAQ_ITEMS = [
  {
    q: "How does Digital Labour Chowk verify workers and tradesmen?",
    a: "Every craftsman on our platform undergoes a multi-layer verification process including government Aadhaar KYC verification, phone number authentication, prior trade experience validation, and contractor skill ratings.",
  },
  {
    q: "Is there really 0% commission on worker wages?",
    a: "Yes, 100% transparent. Digital Labour Chowk does not deduct any middleman commission from worker earnings. Craftsmen receive their full hard-earned daily and weekly wages directly in their bank accounts via Direct Benefit Transfer (DBT).",
  },
  {
    q: "How fast can a contractor hire labour for urgent site work?",
    a: "Our algorithmic matching system connects local contractors with available verified craftsmen within our 2-hour matching SLA. For bulk deployments (50+ workers), our dedicated enterprise team mobilizes manpower within 24 to 48 hours.",
  },
  {
    q: "What statutory compliance is provided for large enterprise and EPC projects?",
    a: "For registered enterprises and developers, DLC provides complete statutory compliance management, including Provident Fund (PF), Employee State Insurance (ESIC), Building & Other Construction Workers (BOCW) welfare compliance, and GST-compliant invoicing.",
  },
];

export function HomeFAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [askQuery, setAskQuery] = useState("");
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [promptIdx, setPromptIdx] = useState(0);

  const PROMPTS = [
    "How fast can you deploy 50 workers?",
    "Are all workers verified with Aadhaar KYC?",
    "How does biometric muster roll attendance work?",
    "Can DLC handle statutory PF, ESIC & BOCW?",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setPromptIdx((prev) => (prev + 1) % PROMPTS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [PROMPTS.length]);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!askQuery.trim()) return;

    // Smart contextual instant lookup
    const qLower = askQuery.toLowerCase();
    if (qLower.includes("fast") || qLower.includes("deploy") || qLower.includes("time") || qLower.includes("sla")) {
      setAiResponse("Verified workers are dispatched within 2 to 24 hours depending on batch size. Emergency 2-hour backup worker replacement is guaranteed.");
    } else if (qLower.includes("kyc") || qLower.includes("aadhaar") || qLower.includes("police") || qLower.includes("verify")) {
      setAiResponse("100% of tradesmen undergo government Aadhaar biometric KYC and prior contractor performance rating before dispatch.");
    } else if (qLower.includes("attendance") || qLower.includes("biometric") || qLower.includes("muster") || qLower.includes("app")) {
      setAiResponse("DLC Thekedar app records biometric face and fingerprint attendance on-site with GPS geofencing, automatically compiling daily muster rolls.");
    } else if (qLower.includes("pf") || qLower.includes("esic") || qLower.includes("compliance") || qLower.includes("bocw") || qLower.includes("gst")) {
      setAiResponse("We provide full statutory compliance: consolidated GST invoices, PF/ESIC deposits, and BOCW welfare documentation with 1-click export.");
    } else {
      setAiResponse("We received your question! Our site coordinator is available right now on +91 9654007500 to assist with your project manpower needs.");
    }
  };

  return (
    <section className="cv-auto w-full bg-[#08090C] py-10 sm:py-14 border-t border-white/[0.08] relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header: Compact Badge + Split Title & Subtitle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
              <span className="text-blue-400">✦</span>
              <span>FAQ</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-white tracking-tight leading-[1.08]">
              Questions, <span className="text-white/40">answered.</span>
            </h2>
          </div>

          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-md font-normal">
            Quick answers on hiring, deployment SLAs, KYC verification, and statutory compliance. Ask our assistant or support desk directly.
          </p>
        </div>

        {/* 2-Column Main Layout: Compact Accordion (Left) + Compact Assistant Card (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
          
          {/* Left Column: Compact 4-Item Accordion List */}
          <div className="lg:col-span-7 space-y-2.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <div
                  key={idx}
                  className={`rounded-xl sm:rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? "bg-[#14151B] border-white/15 shadow-lg"
                      : "bg-[#0F1015]/80 border-white/5 hover:border-white/10 hover:bg-[#121319]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    className="w-full py-3 sm:py-3.5 px-4 sm:px-5 text-left flex items-center justify-between gap-3 focus:outline-none cursor-pointer"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <span className="text-xs font-mono font-medium text-slate-500 shrink-0">
                        {num}
                      </span>
                      <span
                        style={{ color: isOpen ? "#ffffff" : "#cbd5e1" }}
                        className="text-xs sm:text-sm font-bold transition-colors"
                      >
                        {item.q}
                      </span>
                    </div>

                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border transition-all ${
                      isOpen
                        ? "bg-white/10 border-white/20 text-white"
                        : "bg-white/5 border-white/5 text-slate-400"
                    }`}>
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      style={{ color: "#94a3b8" }}
                      className="px-4 sm:px-5 pb-3.5 pt-2 pl-10 sm:pl-11 text-xs sm:text-[13px] leading-relaxed border-t border-white/5 animate-in fade-in duration-200"
                    >
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Compact Blue Fluid Video Card with Frosted Glass Search Assistant */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex items-center justify-center p-3.5 sm:p-4 bg-[#041335]">
              
              {/* Blue Pattern Fluid Loop Video (blur + saturate dissolves baked-in 1px hairline artifacts while preserving smooth animated blue aurora waves) */}
              <video
                src="/videos/faq-blue-pattern.mp4"
                poster="/images/faq-blue-poster.jpg"
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-fill scale-[1.20] blur-[10px] saturate-125 brightness-110 select-none pointer-events-none"
              />

              {/* Subtle ambient vignette blend */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#030B1E]/35 via-transparent to-[#030B1E]/20 pointer-events-none" />

              {/* Interactive Frosted Glass Assistant Box (solid dark fill cleanly masks inner video frame) */}
              <div className="relative z-10 w-full rounded-xl sm:rounded-2xl bg-[#080A12] border border-white/15 p-4 sm:p-5 shadow-2xl">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white tracking-tight">
                    Still have questions?
                  </h4>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  Ask DLC about workforce mobilization, worker KYC, attendance, or billing — or reach our team directly.
                </p>

                {/* Interactive Search / Ask Form */}
                <form onSubmit={handleAskSubmit} className="relative mb-2.5">
                  <input
                    type="text"
                    value={askQuery}
                    onChange={(e) => setAskQuery(e.target.value)}
                    placeholder={PROMPTS[promptIdx]}
                    className="w-full pl-3 pr-10 py-2 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#2120EA] focus:bg-white/15 transition-all"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 bottom-1.5 w-7 rounded-lg bg-white hover:bg-slate-200 text-slate-950 flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Submit question"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>

                {/* Quick Prompt Pill Chips */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {[
                    "Deployment SLA?",
                    "Aadhaar KYC?",
                    "Biometric muster?",
                    "PF & ESIC?",
                  ].map((chip) => (
                    <button
                      type="button"
                      key={chip}
                      onClick={() => setAskQuery(chip)}
                      className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white border border-white/10 transition-colors cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                {/* AI / Instant Response Box */}
                {aiResponse && (
                  <div className="mb-3 p-2.5 rounded-xl bg-blue-950/70 border border-blue-500/30 text-xs text-blue-200 animate-in fade-in duration-200 leading-relaxed">
                    {aiResponse}
                  </div>
                )}

                {/* Support Contact Footer */}
                <div className="flex items-center justify-between pt-2.5 border-t border-white/10 text-xs">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-white hover:text-blue-300 font-semibold transition-colors group"
                  >
                    <span>Contact support</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <a
                    href="tel:+919654007500"
                    className="text-slate-400 hover:text-white transition-colors font-medium"
                  >
                    +91 9654007500
                  </a>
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
