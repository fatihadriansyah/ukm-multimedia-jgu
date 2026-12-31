"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { brandInfo } from "@/data/multimediaData";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (visualRef.current) {
        gsap.to(visualRef.current, {
          yPercent: 10,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (headlineRef.current) {
        gsap.to(headlineRef.current, {
          y: -26,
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
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-bg pt-28 sm:pt-36"
    >
      {/* Editorial Top Composition */}
      <div className="container-editorial flex flex-1 flex-col justify-center pb-14 lg:pb-20">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Typography Block */}
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 text-sm font-semibold tracking-wide text-accent sm:text-[15px]"
            >
              {brandInfo.university} &middot; {brandInfo.cabinetFull}
            </motion.p>

            <h1
              ref={headlineRef}
              className="font-display text-[clamp(3.1rem,8.4vw,7.4rem)] font-bold leading-[0.93] tracking-[-0.04em] text-ink"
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

          {/* Concise Intro & Action Block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6 lg:col-span-4 lg:pb-2"
          >
            <p className="max-w-[38ch] text-[15.5px] leading-[1.68] text-ink-muted sm:text-[16.5px]">
              Ruang kolektif mahasiswa untuk fotografi, videografi, desain visual,
              dan jurnalistik kampus. Bergerak jujur, rapi, dan searah menuju{" "}
              <strong className="font-semibold text-ink">#{brandInfo.tagline}</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3">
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
            </div>
          </motion.div>
        </div>

        {/* Hero Visual Frame with Parallax */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 overflow-hidden rounded-[26px] border border-line bg-bg-soft sm:mt-16 sm:rounded-[32px]"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9]">
            <div ref={visualRef} className="absolute inset-0 scale-105 will-change-transform">
              <Image
                src={brandInfo.heroGroupImage}
                alt={`Dokumentasi bersama ${brandInfo.name} - ${brandInfo.cabinetName}`}
                fill
                priority
                className="object-cover object-[50%_38%]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface px-5 py-3.5 text-xs font-medium text-ink-muted sm:px-7 sm:text-[13px]">
            <span>Kabinet {brandInfo.cabinetName} &mdash; Jakarta Global University</span>
            <span className="text-accent">#{brandInfo.tagline}</span>
          </div>
        </motion.div>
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
