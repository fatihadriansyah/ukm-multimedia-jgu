"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { brandInfo } from "@/data/multimediaData";
import { HeroLogo3D } from "@/components/HeroLogo3D";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (headlineRef.current) {
        gsap.to(headlineRef.current, {
          y: -22,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const marqueeLoop = [...brandInfo.marqueeItems, ...brandInfo.marqueeItems];

  return (
    <section
      id="beranda"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-bg pt-24 sm:pt-32"
    >
      {/* Editorial 2-Column Hero with 3D Rotating Logo */}
      <div className="container-editorial flex flex-1 flex-col justify-center py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left: Headline, Short Copy & CTA */}
          <div className="order-2 flex flex-col gap-6 lg:order-1 lg:col-span-7">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mb-4 text-sm font-semibold tracking-wide text-accent sm:mb-5 sm:text-[15px]"
              >
                {brandInfo.university} &middot; {brandInfo.cabinetFull}
              </motion.p>

              <h1
                ref={headlineRef}
                className="font-display text-[clamp(2.85rem,7.2vw,6.2rem)] font-bold leading-[0.94] tracking-[-0.04em] text-ink"
              >
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.72, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="block"
                  >
                    UKM Multimedia
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.72, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
                    className="block text-accent"
                  >
                    {brandInfo.cabinetName}
                  </motion.span>
                </span>
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[44ch] text-[15px] leading-[1.7] text-ink-muted sm:text-[16.5px]"
            >
              Ruang kolektif mahasiswa untuk fotografi, videografi, desain visual,
              dan jurnalistik kampus. Bergerak jujur, rapi, dan searah menuju{" "}
              <strong className="font-semibold text-ink">#{brandInfo.tagline}</strong>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <motion.a
                href="#kegiatan"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[14px] font-semibold text-white hover:bg-accent-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Jelajahi Karya
                <ArrowDownRight className="h-4 w-4" strokeWidth={2} />
              </motion.a>
              <motion.a
                href="#visi-misi"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-[14px] font-semibold text-ink hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Kenal Lebih Dekat
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </motion.a>
            </motion.div>
          </div>

          {/* Right: 3D Auto-Rotating Multimedia Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 lg:col-span-5 lg:-mt-8"
          >
            <HeroLogo3D />
          </motion.div>
        </div>
      </div>

      {/* Running Marquee Ticker */}
      <div
        className="w-full overflow-hidden border-y border-line py-4"
        style={{ backgroundColor: "var(--ticker-bg)", color: "var(--ticker-text)" }}
        aria-label="Sorotan identitas UKM Multimedia JGU"
      >
        <div className="marquee-track flex items-center gap-10 pr-10">
          {marqueeLoop.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex shrink-0 items-center gap-10 font-display text-sm font-semibold tracking-[0.14em] uppercase sm:text-[15px]"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent-light" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
