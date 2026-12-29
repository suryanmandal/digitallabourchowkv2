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

export default function StatsSectionWrapper() {
  return <StatsMarqueeSection />;
}

// SECTION 4: STATS COUNTER & TESTIMONIALS (Split Section with Auto-Carousel)
// =============================================================================
interface MetricItem {
  id: string;
  target: number;
  suffix: string;
  label: string;
  icon: React.ReactNode;
}

const STATS_METRICS: MetricItem[] = [
  {
    id: "workers",
    target: 350000,
    suffix: "+",
    label: "REGISTERED WORKERS",
    icon: <Users className="w-4 h-4 text-[#2120EA]" />,
  },
  {
    id: "contractors",
    target: 20000,
    suffix: "+",
    label: "TRUSTED CONTRACTORS",
    icon: <HardHat className="w-4 h-4 text-[#D4A017]" />,
  },
  {
    id: "companies",
    target: 50,
    suffix: "+",
    label: "BIG CONSTRUCTION COMPANIES",
    icon: <Building2 className="w-4 h-4 text-[#16A34A]" />,
  },
  {
    id: "cities",
    target: 6000,
    suffix: "+",
    label: "CITIES ACROSS INDIA",
    icon: <MapPin className="w-4 h-4 text-[#E65100]" />,
  },
];

function AnimatedCounter({ target, suffix, isVisible }: { target: number; suffix: string; isVisible: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp: number | null = null;
    const duration = 2000;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeProgress * target));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    const animFrame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animFrame);
  }, [isVisible, target]);

  return (
    <span>
      {count.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

// =============================================================================
// SECTION 4: STATS MARQUEE (Stationary Responsive Grid with Scroll Count-Up Animation)
// =============================================================================
export function StatsMarqueeSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="cv-auto w-full bg-[#FAFAFC] pt-0 pb-6 sm:pb-10 border-t-0 overflow-hidden">
      <div ref={statsRef} className="w-full">
        <div className="w-full bg-white border-y border-slate-200/90 py-6 sm:py-7 shadow-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-center">
              {STATS_METRICS.map((metric, idx) => (
                <div
                  key={metric.id}
                  className={`flex items-center justify-start lg:justify-center group cursor-default ${
                    idx !== STATS_METRICS.length - 1 ? "lg:border-r lg:border-slate-200 lg:pr-4" : ""
                  }`}
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center flex-shrink-0 shadow-xs group-hover:scale-105 group-hover:border-blue-300 transition-all">
                    {metric.icon}
                  </div>

                  <div className="flex flex-col text-left ml-3 min-w-0">
                    <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-none tabular-nums">
                      <AnimatedCounter
                        target={metric.target}
                        suffix={metric.suffix}
                        isVisible={hasAnimated}
                      />
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 tracking-wider uppercase mt-1 leading-tight">
                      {metric.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
