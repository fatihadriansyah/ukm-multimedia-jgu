"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { visionMissionData } from "@/data/multimediaData";

gsap.registerPlugin(ScrollTrigger);

export function VisionMissionSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-vm-reveal]", {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="visi-misi"
      ref={sectionRef}
      className="bg-bg-soft py-24 sm:py-32 lg:py-40"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Heading */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32" data-vm-reveal>
              <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl">
                Arah gerak kami
              </h2>
              <p className="mt-5 max-w-[30ch] text-[15.5px] leading-[1.7] text-ink-muted">
                Landasan yang menjaga setiap karya tetap selaras antara kreativitas,
                dokumentasi kampus, dan kebersamaan tim.
              </p>
            </div>
          </div>

          {/* Right Editorial Content */}
          <div className="flex flex-col gap-16 lg:col-span-8">
            {/* Visi */}
            <div className="border-t border-line-strong pt-8" data-vm-reveal>
              <p className="mb-4 text-sm font-semibold text-accent">
                {visionMissionData.visionLabel}
              </p>
              <blockquote className="font-display text-[clamp(1.6rem,3.1vw,2.55rem)] font-medium leading-[1.24] tracking-[-0.025em] text-ink">
                &ldquo;{visionMissionData.visionText}&rdquo;
              </blockquote>
            </div>

            {/* Misi */}
            <div className="border-t border-line-strong pt-8">
              <p className="mb-8 text-sm font-semibold text-accent" data-vm-reveal>
                {visionMissionData.missionLabel}
              </p>

              <ol className="divide-y divide-line">
                {visionMissionData.missions.map((mission, idx) => (
                  <li
                    key={mission.id}
                    data-vm-reveal
                    className="grid grid-cols-1 gap-3 py-7 first:pt-0 sm:grid-cols-12 sm:gap-6"
                  >
                    <span className="font-display text-sm font-semibold text-accent sm:col-span-2">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-[22px]">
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
