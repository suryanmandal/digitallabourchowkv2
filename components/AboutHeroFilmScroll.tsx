"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Sparkles,
  CheckCircle2,
  Users,
  HardHat,
  Building2,
  MapPin,
  Pause,
  Play,
} from "lucide-react";

interface SceneMeta {
  id: number;
  img: string;
  alt: string;
  actTitle: string;
  storyLine: string;
}

const SCENES: SceneMeta[] = [
  {
    id: 1,
    img: "/film/scene-1-1080p.webp",
    alt: "Physical labour chowk establishing shot",
    actTitle: "Act I • The Roadside Chowk",
    storyLine: "Every morning at dawn across India, millions of skilled tradesmen wait by the roadside, hoping for work.",
  },
  {
    id: 2,
    img: "/film/scene-2-1080p.webp",
    alt: "Contractor arrives on commuter motorcycle",
    actTitle: "Act II • Searching for Manpower",
    storyLine: "Contractors travel from chowk to chowk on motorcycles, desperately searching for trustworthy tradesmen.",
  },
  {
    id: 3,
    img: "/film/scene-3-1080p.webp",
    alt: "Contractor speaks: I need more workers",
    actTitle: "Act III • The Demand Gap",
    storyLine: "Traditional physical chowks are unpredictable: contractors face shortages while workers return empty-handed.",
  },
  {
    id: 4,
    img: "/film/scene-4-1080p.webp",
    alt: "Worker holding up smartphone: Download DLC mobile app",
    actTitle: "Act IV • The Digital Shift",
    storyLine: "India's craftsmen have gone digital. A smartphone eliminates hours of roadside waiting with direct job dispatches.",
  },
  {
    id: 5,
    img: "/film/scene-5-1080p.webp",
    alt: "Over-the-shoulder smartphone view with DLC app on Google Play",
    actTitle: "Act V • Direct Matchmaking",
    storyLine: "0% commission, biometric Aadhaar KYC, and 100% transparent daily wage settlements direct to bank accounts.",
  },
  {
    id: 6,
    img: "/film/scene-6-1080p.webp",
    alt: "Contractor and verified workers standing together at construction site",
    actTitle: "Act VI • Building India With Dignity",
    storyLine: "Verified manpower deployed in 2 hours. Safety, compliance, and guaranteed wages formalizing Indian construction.",
  },
];

const STATS = [
  {
    value: "3,50,000+",
    label: "Verified Workers",
    sub: "Across 6,000+ Indian towns",
    icon: Users,
  },
  {
    value: "20,000+",
    label: "Trusted Contractors",
    sub: "General & sub-contractors",
    icon: HardHat,
  },
  {
    value: "850+",
    label: "Enterprise Builders",
    sub: "Turnkey EPCs & Developers",
    icon: Building2,
  },
  {
    value: "15+",
    label: "Industrial Hubs",
    sub: "From Delhi NCR to Bengaluru",
    icon: MapPin,
  },
];

interface Leaf {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  rotation: number;
  vRot: number;
  flip: number;
  vFlip: number;
  color: string;
  opacity: number;
}

const AUTO_ADVANCE_MS = 2400;

export default function AboutHeroFilmScroll() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeSceneRef = useRef(0);
  const [activeScene, setActiveScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(110);

  useEffect(() => {
    activeSceneRef.current = activeScene;
  }, [activeScene]);

  // Measure dynamic site header height so hero fits cleanly in the first viewport fold
  useEffect(() => {
    const updateHeaderHeight = () => {
      const headerEl = document.querySelector("header");
      if (headerEl) {
        setHeaderHeight(Math.round(headerEl.getBoundingClientRect().height));
      }
    };
    updateHeaderHeight();
    window.addEventListener("resize", updateHeaderHeight);
    return () => window.removeEventListener("resize", updateHeaderHeight);
  }, []);

  // ---------------------------------------------------------------------------
  // 1. AUTOSCROLL / AUTO-ADVANCING CINEMA STORY ENGINE (Zero Scroll-Pin Trap)
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (!isPlaying || isHovered) return;

    const timer = window.setInterval(() => {
      setActiveScene((prev) => (prev + 1) % SCENES.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered]);

  const goToScene = (idx: number) => {
    setActiveScene((idx + SCENES.length) % SCENES.length);
  };

  // Horizontal touch swipe support for mobile/tablet
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 35) {
      if (deltaX < 0) {
        goToScene(activeScene + 1);
      } else {
        goToScene(activeScene - 1);
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  // ---------------------------------------------------------------------------
  // 2. BLOWING LEAVES PARTICLE SYSTEM (Active ONLY during Scene 1)
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    const leafColors = ["#48762B", "#5E8F35", "#3D6222", "#7AA845", "#517E30"];
    const leaves: Leaf[] = [];
    const NUM_LEAVES = 24;

    const spawnLeaf = (resetAnywhere = false): Leaf => {
      const startX = resetAnywhere
        ? Math.random() * width
        : width * 0.55 + Math.random() * (width * 0.45);
      const startY = resetAnywhere
        ? Math.random() * height * 0.7
        : -20 + Math.random() * (height * 0.35);

      return {
        x: startX,
        y: startY,
        size: 7 + Math.random() * 8,
        vx: -(1.2 + Math.random() * 1.6),
        vy: 0.8 + Math.random() * 1.3,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.05,
        flip: Math.random() * Math.PI,
        vFlip: 0.03 + Math.random() * 0.04,
        color: leafColors[Math.floor(Math.random() * leafColors.length)],
        opacity: 0.6 + Math.random() * 0.35,
      };
    };

    for (let i = 0; i < NUM_LEAVES; i++) {
      leaves.push(spawnLeaf(true));
    }

    let time = 0;
    let leafFade = 1;
    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      const targetFade = activeSceneRef.current === 0 ? 1 : 0;
      leafFade += (targetFade - leafFade) * 0.08;

      if (leafFade > 0.01) {
        for (let i = 0; i < leaves.length; i++) {
          const l = leaves[i];
          l.x += l.vx + Math.sin(time + l.flip) * 0.9;
          l.y += l.vy;
          l.rotation += l.vRot;
          l.flip += l.vFlip;

          if (l.y > height + 30 || l.x < -30) {
            leaves[i] = spawnLeaf(false);
            continue;
          }

          ctx.save();
          ctx.translate(l.x, l.y);
          ctx.rotate(l.rotation);
          ctx.scale(Math.cos(l.flip), 1);
          ctx.globalAlpha = l.opacity * leafFade;

          ctx.beginPath();
          const s = l.size;
          ctx.moveTo(0, -s);
          ctx.bezierCurveTo(s * 0.75, -s * 0.3, s * 0.75, s * 0.5, 0, s);
          ctx.bezierCurveTo(-s * 0.75, s * 0.5, -s * 0.75, -s * 0.3, 0, -s);
          ctx.fillStyle = l.color;
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(0, -s * 0.85);
          ctx.lineTo(0, s * 0.95);
          ctx.strokeStyle = "rgba(0,0,0,0.18)";
          ctx.lineWidth = 0.7;
          ctx.stroke();

          ctx.restore();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section
      className="relative w-full bg-white m-0 p-0 border-b border-slate-200/80"
      style={{
        ["--header-height" as string]: `${headerHeight}px`,
      }}
      aria-label="DLC Auto-Playing Visual Journey"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* NORMAL SINGLE-VIEWPORT CONTAINER (No 450vh Scroll Lock) */}
      <div
        className="relative w-full sm:h-[calc(100vh-var(--header-height))] sm:min-h-[540px] sm:max-h-[760px] overflow-hidden select-none bg-white flex flex-col justify-between sm:justify-center"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* =================================================================== */}
        {/* CINEMATIC AUTO-PLAYING STAGE (16:9 on Mobile, Full Bleed on Desktop) */}
        {/* =================================================================== */}
        <div className="relative w-full aspect-[16/9] sm:aspect-auto sm:h-full overflow-hidden shrink-0 bg-[#EBF3FB]">
          <div className="absolute inset-0 bg-gradient-to-b from-[#E2EFFB] via-[#EAF3FA] to-[#DCEBFA] pointer-events-none" />

          {/* STACKED 6 AUTO-CROSSFADING SCENE FRAMES */}
          {SCENES.map((scene, idx) => {
            const isActive = idx === activeScene;
            return (
              <div
                key={scene.id}
                className="absolute inset-0 w-full h-full transition-opacity duration-500 ease-in-out"
                style={{
                  opacity: isActive ? 1 : 0,
                  pointerEvents: isActive ? "auto" : "none",
                  zIndex: isActive ? 10 : 1,
                }}
              >
                <Image
                  src={scene.img}
                  alt={scene.alt}
                  fill
                  priority={idx <= 1}
                  quality={80}
                  sizes="100vw"
                  className="object-cover object-top select-none w-full h-full"
                />
              </div>
            );
          })}

          {/* CANVAS OVERLAY: Wind-Blown Leaves Simulation (Scene 1 Only) */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-20"
          />

          {/* Top-Right Auto-Play Status Pill (Desktop) */}
          <div className="hidden sm:flex items-center gap-2 absolute top-4 right-6 z-40 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white text-[11px] font-mono">
            <span
              className={`w-2 h-2 rounded-full ${
                isPlaying && !isHovered ? "bg-[#00CA98] animate-pulse" : "bg-amber-400"
              }`}
            />
            <span>{SCENES[activeScene].actTitle}</span>
          </div>

          {/* Floating Prev / Next Arrow Controls (Desktop & Tablet) */}
          <button
            type="button"
            onClick={() => goToScene(activeScene - 1)}
            className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 backdrop-blur-xs text-white items-center justify-center border border-white/20 active:scale-90 transition-all shadow-md cursor-pointer"
            aria-label="Previous scene"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => goToScene(activeScene + 1)}
            className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 backdrop-blur-xs text-white items-center justify-center border border-white/20 active:scale-90 transition-all shadow-md cursor-pointer"
            aria-label="Next scene"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* =============================================================== */}
          {/* SCENE 1 BRAND TITLE: "Digital Labour Chowk" + Punchline          */}
          {/* =============================================================== */}
          <div
            className={`absolute inset-y-0 left-0 w-[78%] sm:w-[58%] lg:w-[48%] px-4 py-3 sm:py-12 sm:pl-18 sm:pr-12 lg:pl-20 lg:pr-16 flex flex-col justify-center transition-opacity duration-500 ${
              activeScene === 0 ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            }`}
            style={{ zIndex: 35 }}
          >
            <div className="inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-3.5 py-0.5 sm:py-1 rounded-full bg-white/95 backdrop-blur-md border border-blue-200/80 text-[#2120EA] text-[8px] sm:text-xs font-black uppercase tracking-wider mb-1 sm:mb-3.5 shadow-sm w-fit">
              <Sparkles className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#2120EA]" />
              <span>One Nation • One Labour Chowk</span>
            </div>

            <h1 className="text-base sm:text-5xl lg:text-6xl xl:text-7xl font-black text-[#1E1926] tracking-tight leading-[1.08] mb-0.5 sm:mb-3 drop-shadow-sm">
              Digital Labour <span className="text-[#2120EA]">Chowk</span>
            </h1>

            <p className="text-[10px] sm:text-xl lg:text-2xl font-black text-slate-800 tracking-tight leading-snug max-w-md drop-shadow-xs">
              India&apos;s 1st Digital Construction Workforce Platform.
            </p>

            <a
              href="#about-story"
              className="mt-1.5 sm:mt-6 inline-flex items-center gap-1 sm:gap-2 text-[8px] sm:text-xs font-heading font-bold text-[#2120EA] bg-white/95 hover:bg-white backdrop-blur-sm px-2.5 sm:px-4 py-1 sm:py-2 rounded-md sm:rounded-xl border border-blue-200 shadow-sm w-fit transition-colors"
            >
              <span>Explore Our Story</span>
              <ChevronDown className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </a>
          </div>

          {/* =============================================================== */}
          {/* READY TO DEPLOY CTA OVERLAY (Shown on Scenes 5 & 6)             */}
          {/* =============================================================== */}
          <div
            className={`absolute inset-x-2 sm:inset-x-0 bottom-11 sm:bottom-20 z-40 flex items-center justify-center p-0.5 sm:p-3 transition-opacity duration-500 ${
              activeScene >= 4 ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            }`}
          >
            <div className="bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-2xl max-w-lg w-full flex items-center justify-between gap-2.5 sm:gap-4">
              <div className="min-w-0">
                <h4 className="text-[11px] sm:text-sm font-black text-[#1E1926] tracking-tight flex items-center gap-1 sm:gap-1.5 truncate">
                  <span>Ready to Deploy?</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00CA98] shrink-0" />
                </h4>
                <p className="text-[9px] sm:text-[11px] text-[#78787C] font-medium truncate mt-0.5">
                  Join 350,000+ workers
                </p>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <a
                  href="https://play.google.com/store/apps"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl bg-[#2120EA] hover:bg-[#1A1ABB] text-white font-heading font-bold text-[10px] sm:text-[11px] uppercase tracking-wider shadow-sm transition-all active:scale-95"
                >
                  <Download className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  <span>GET APP</span>
                </a>
                <a
                  href="https://onboarding.digitallabourchowk.com/login"
                  className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl bg-[#F1F4F9] hover:bg-slate-200 text-[#1E1926] font-heading font-bold text-[10px] sm:text-[11px] transition-colors"
                >
                  <span>Portal</span>
                  <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* =============================================================== */}
          {/* FLOATING BOTTOM AUTO-PLAY CONTROLS & SUBTITLE PILL              */}
          {/* =============================================================== */}
          <div className="absolute inset-x-0 bottom-2 sm:bottom-5 z-40 flex flex-col items-center px-2 sm:px-6 pointer-events-none">
            <div className="bg-[#080C16]/88 backdrop-blur-md border border-white/20 text-white rounded-full px-2.5 py-1 sm:px-5 sm:py-2 shadow-2xl flex items-center gap-2 sm:gap-3.5 max-w-3xl w-full justify-between pointer-events-auto">
              <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => goToScene(activeScene - 1)}
                  className="sm:hidden w-5 h-5 rounded-full bg-white/10 text-white flex items-center justify-center shrink-0 cursor-pointer"
                  aria-label="Previous scene (mobile)"
                >
                  <ChevronLeft className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 transition cursor-pointer"
                  aria-label={isPlaying ? "Pause story slideshow" : "Play story slideshow"}
                >
                  {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => goToScene(activeScene + 1)}
                  className="sm:hidden w-5 h-5 rounded-full bg-white/10 text-white flex items-center justify-center shrink-0 cursor-pointer"
                  aria-label="Next scene (mobile)"
                >
                  <ChevronRight className="w-3 h-3" />
                </button>
                <span className="text-[9px] sm:text-xs font-mono font-bold text-[#00A2FF] uppercase tracking-wider bg-blue-500/20 border border-blue-400/30 px-1.5 sm:px-2 py-0.5 rounded shrink-0">
                  0{activeScene + 1}/06
                </span>
                <p className="text-[10px] sm:text-xs md:text-sm font-medium text-slate-200 truncate">
                  {SCENES[activeScene].storyLine}
                </p>
              </div>

              {/* Scene jump dots */}
              <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                {SCENES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToScene(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      activeScene === idx ? "w-4 sm:w-6 bg-[#00A2FF]" : "w-1.5 bg-white/35 hover:bg-white/60"
                    }`}
                    aria-label={`Jump to scene ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* =================================================================== */}
        {/* MOBILE DOCK: Prominent Platform Statistics Below Auto-Play Hero     */}
        {/* =================================================================== */}
        <div className="sm:hidden w-full bg-white border-t border-slate-200/90 flex flex-col justify-between p-3.5 pb-4 z-30 shadow-xs">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 shrink-0">
            <span className="text-[11px] font-black text-[#1E1926] uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#00CA98] animate-pulse" />
              DLC Platform Scale
            </span>
            <span className="text-[9px] font-bold text-[#2120EA] bg-[#F1F4F9] px-2 py-0.5 rounded-full border border-blue-100 uppercase tracking-wider">
              Live Network
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 py-2.5">
            {STATS.map((s, idx) => {
              const IconComp = s.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col justify-between bg-gradient-to-br from-[#F1F4F9] to-blue-50/40 rounded-2xl p-3 border border-blue-100/80 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black font-heading tabular-nums text-[#2120EA] tracking-tight leading-none">
                      {s.value}
                    </span>
                    <div className="w-7 h-7 rounded-xl bg-blue-100/80 flex items-center justify-center text-[#2120EA] shrink-0">
                      <IconComp className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="mt-2">
                    <span className="text-xs font-black text-[#1E1926] leading-snug block">
                      {s.label}
                    </span>
                    <span className="text-[10px] text-[#78787C] font-medium leading-tight block mt-0.5">
                      {s.sub}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
