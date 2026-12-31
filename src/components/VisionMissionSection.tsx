"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { visionMissionData } from "@/data/multimediaData";

gsap.registerPlugin(ScrollTrigger);

export function VisionMissionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  // Default tertutup semua khusus untuk accordion mobile
  const [openMissionId, setOpenMissionId] = useState<string | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-vm-reveal]", {
        y: 30,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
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

  const toggleMission = (id: string) => {
    setOpenMissionId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="visi-misi"
      ref={sectionRef}
      className="bg-bg-soft py-16 sm:py-28 lg:py-40"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Heading */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32" data-vm-reveal>
              <h2 className="font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl">
                Arah gerak kami
              </h2>
              <p className="mt-4 max-w-[30ch] text-[14.5px] leading-[1.68] text-ink-muted sm:mt-5 sm:text-[15.5px]">
                Landasan yang menjaga setiap karya tetap selaras antara kreativitas,
                dokumentasi kampus, dan kebersamaan tim.
              </p>
            </div>
          </div>

          {/* Right Editorial Content */}
          <div className="flex flex-col gap-12 sm:gap-16 lg:col-span-8">
            {/* Visi */}
            <div className="border-t border-line-strong pt-6 sm:pt-8" data-vm-reveal>
              <p className="mb-3 text-sm font-semibold text-accent sm:mb-4">
                {visionMissionData.visionLabel}
              </p>
              <blockquote className="font-display text-[clamp(1.35rem,3.1vw,2.55rem)] font-medium leading-[1.28] tracking-[-0.025em] text-ink sm:leading-[1.24]">
                &ldquo;{visionMissionData.visionText}&rdquo;
              </blockquote>
            </div>

            {/* Misi */}
            <div className="border-t border-line-strong pt-6 sm:pt-8">
              <p className="mb-4 text-sm font-semibold text-accent sm:mb-8" data-vm-reveal>
                {visionMissionData.missionLabel}
              </p>

              {/* Mobile: Compact Accordion */}
              <ol className="divide-y divide-line border-b border-line sm:hidden">
                {visionMissionData.missions.map((mission, idx) => {
                  const isOpen = openMissionId === mission.id;
                  return (
                    <li key={mission.id} data-vm-reveal>
                      <button
                        type="button"
                        onClick={() => toggleMission(mission.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 py-4 text-left focus:outline-none focus-visible:bg-accent-soft/50"
                      >
                        <div className="flex items-baseline gap-3">
                          <span className="font-display text-xs font-semibold text-accent">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <h3
                            className={`font-display text-[17px] font-semibold leading-snug tracking-tight ${
                              isOpen ? "text-accent" : "text-ink"
                            }`}
                          >
                            {mission.title}
                          </h3>
                        </div>

                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-ink-subtle transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-accent" : ""
                          }`}
                          strokeWidth={2}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key={`${mission.id}-mobile-body`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pb-4 pl-7 text-[14px] leading-[1.65] text-ink-muted">
                              {mission.description}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ol>

              {/* Tablet & Desktop: Full Open Editorial List */}
              <ol className="hidden divide-y divide-line sm:block">
                {visionMissionData.missions.map((mission, idx) => (
                  <li
                    key={mission.id}
                    data-vm-reveal
                    className="grid grid-cols-12 gap-6 py-7 first:pt-0"
                  >
                    <span className="col-span-2 font-display text-sm font-semibold text-accent">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="col-span-10">
                      <h3 className="font-display text-[22px] font-semibold tracking-tight text-ink">
                        {mission.title}
                      </h3>
                      <p className="mt-2 max-w-[58ch] text-[15.5px] leading-[1.7] text-ink-muted">
                        {mission.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
