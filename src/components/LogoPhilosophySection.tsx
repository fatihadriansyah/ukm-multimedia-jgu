"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { brandInfo, logoPhilosophyData, type LogoPhilosophyItem } from "@/data/multimediaData";

gsap.registerPlugin(ScrollTrigger);

// Transformasi fokus organik pada logo tanpa menutupi bentuk aslinya
const logoFocusStyles: Record<
  LogoPhilosophyItem["id"],
  {
    scale: number;
    x: string;
    y: string;
    rotate: number;
    origin: string;
  }
> = {
  "ribbon-m": {
    scale: 1.09,
    x: "4%",
    y: "1%",
    rotate: -1.2,
    origin: "30% 42%",
  },
  "play-icon": {
    scale: 1.12,
    x: "-6%",
    y: "-2%",
    rotate: 1.4,
    origin: "72% 54%",
  },
  "blue-color": {
    scale: 1,
    x: "0%",
    y: "0%",
    rotate: 0,
    origin: "50% 50%",
  },
};

const brandSwatches = [
  { name: "Cyan", hex: "#00A8E8" },
  { name: "Azure", hex: "#0066B8" },
  { name: "Navy", hex: "#003B82" },
];

export function LogoPhilosophySection() {
  const [activeId, setActiveId] = useState<LogoPhilosophyItem["id"]>("ribbon-m");
  const sectionRef = useRef<HTMLElement>(null);
  const focus = logoFocusStyles[activeId];
  const activeItem =
    logoPhilosophyData.find((item) => item.id === activeId) ?? logoPhilosophyData[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-logo-reveal]", {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="filosofi-logo"
      ref={sectionRef}
      className="bg-bg py-16 sm:py-24 lg:py-36"
    >
      <div className="container-editorial">
        {/* Heading */}
        <div
          className="mb-8 flex flex-col justify-between gap-4 border-b border-line pb-6 sm:mb-14 sm:gap-6 sm:pb-8 md:flex-row md:items-end"
          data-logo-reveal
        >
          <h2 className="font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl">
            Filosofi Logo
          </h2>
          <p className="max-w-[42ch] text-[14.5px] leading-[1.65] text-ink-muted sm:text-[15.5px]">
            Tiga elemen utama yang menyatu dalam identitas visual {brandInfo.name}.
            Pilih setiap bagian untuk melihat maknanya.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-16">
          {/* Left: Clean, Unobstructed Logo Showcase */}
          <div className="lg:col-span-6" data-logo-reveal>
            <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[460px] lg:max-w-[560px]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-line bg-bg-soft p-6 sm:aspect-[4/3] sm:rounded-[32px] sm:p-12 lg:p-14">
                {/* Soft ambient glow that responds subtly to selection */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    scale: activeId === "blue-color" ? 1.18 : 1,
                    opacity: activeId === "blue-color" ? 0.9 : 0.55,
                  }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 50%, var(--accent-soft), transparent 68%)",
                  }}
                />

                {/* Unobstructed Official Logo with Organic Focus Motion */}
                <motion.div
                  animate={{
                    scale: focus.scale,
                    x: focus.x,
                    y: focus.y,
                    rotate: focus.rotate,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 140,
                    damping: 22,
                    mass: 0.9,
                  }}
                  style={{ transformOrigin: focus.origin }}
                  className="relative h-full w-full will-change-transform"
                >
                  <Image
                    src={brandInfo.logoPath}
                    alt={`Logo resmi ${brandInfo.name}`}
                    fill
                    className="object-contain select-none"
                    style={{ filter: "var(--logo-filter)" }}
                  />
                </motion.div>
              </div>

              {/* Clean bottom strip: color palette swatches & tagline */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3 px-1 sm:mt-5 sm:justify-between sm:gap-4 sm:px-2">
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4" aria-label="Palet warna logo">
                  {brandSwatches.map((swatch) => (
                    <span
                      key={swatch.hex}
                      title={`${swatch.name} (${swatch.hex})`}
                      className="flex items-center gap-1.5 sm:gap-2"
                    >
                      <span
                        className={`h-3.5 w-3.5 rounded-full border border-black/10 transition-shadow duration-300 sm:h-4 sm:w-4 ${
                          activeId === "blue-color"
                            ? "ring-2 ring-accent/35 ring-offset-2 ring-offset-bg"
                            : ""
                        }`}
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span
                        className={`text-[11px] font-medium transition-colors duration-300 sm:text-[12px] ${
                          activeId === "blue-color" ? "text-ink" : "text-ink-subtle"
                        }`}
                      >
                        {swatch.hex}
                      </span>
                    </span>
                  ))}
                </div>

                <span className="hidden text-xs font-semibold tracking-wide text-accent sm:inline">
                  #{brandInfo.tagline}
                </span>
              </div>
            </div>
          </div>

          {/* Mobile Compact Interactive Switcher (muat nyaman dalam 1 layar HP) */}
          <div className="space-y-4 lg:hidden" data-logo-reveal>
            <div
              className="flex flex-wrap items-center justify-center gap-2 pb-1"
              role="tablist"
              aria-label="Elemen filosofi logo"
            >
              {logoPhilosophyData.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(item.id)}
                    className={`shrink-0 rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
                      isActive
                        ? "border-accent bg-accent text-white"
                        : "border-line bg-bg-soft text-ink-muted hover:text-ink"
                    }`}
                  >
                    {item.title}
                  </button>
                );
              })}
            </div>

            <div className="min-h-[168px] rounded-[22px] border border-line bg-bg-soft p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-xs font-semibold text-accent">
                    {activeItem.subtitle}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-ink">
                    {activeItem.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-ink-muted">
                    {activeItem.description}
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {activeItem.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="rounded-full bg-accent-soft px-3 py-1 text-[11.5px] font-semibold text-accent"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Desktop Editorial Accordion List */}
          <div
            className="hidden flex-col divide-y divide-line border-y border-line lg:col-span-6 lg:flex"
            data-logo-reveal
          >
            {logoPhilosophyData.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  onMouseEnter={() => setActiveId(item.id)}
                  aria-expanded={isActive}
                  className="group relative flex w-full flex-col py-7 pl-5 text-left focus:outline-none focus-visible:bg-accent-soft/50"
                >
                  {/* Subtle vertical accent indicator on the left */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-7 left-0 top-7 w-[3px] rounded-full transition-all duration-300 ${
                      isActive
                        ? "bg-accent opacity-100 scale-y-100"
                        : "bg-line-strong opacity-0 scale-y-50 group-hover:opacity-60 group-hover:scale-y-75"
                    }`}
                  />

                  <div className="flex w-full items-baseline justify-between gap-4">
                    <h3
                      className={`font-display text-2xl font-bold tracking-[-0.025em] transition-colors duration-300 sm:text-[28px] ${
                        isActive ? "text-accent" : "text-ink group-hover:text-accent/80"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <span
                      className={`shrink-0 text-xs font-semibold transition-colors ${
                        isActive ? "text-accent" : "text-ink-subtle"
                      }`}
                    >
                      {item.subtitle}
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key={`${item.id}-body`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 max-w-[52ch] text-[15.5px] leading-[1.72] text-ink-muted">
                          {item.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.keywords.map((kw) => (
                            <span
                              key={kw}
                              className="rounded-full bg-accent-soft px-3.5 py-1 text-xs font-semibold text-accent"
                            >
                              {kw}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
