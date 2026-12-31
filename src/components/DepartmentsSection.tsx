"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Camera, Film, PenTool, Newspaper, ChevronDown } from "lucide-react";
import { brandInfo, departmentsData, type DepartmentItem } from "@/data/multimediaData";

gsap.registerPlugin(ScrollTrigger);

const deptIcons: Record<DepartmentItem["id"], typeof Camera> = {
  Fotografi: Camera,
  Videografi: Film,
  MnD: PenTool,
  Pers: Newspaper,
};

export function DepartmentsSection() {
  // Default tertutup semua baik di desktop maupun mobile
  const [activeId, setActiveId] = useState<DepartmentItem["id"] | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const activeDept = activeId
    ? departmentsData.find((d) => d.id === activeId) ?? null
    : null;

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-dept-reveal]", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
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

  const handleToggle = (id: DepartmentItem["id"]) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="departemen"
      ref={sectionRef}
      className="bg-bg-soft py-16 sm:py-24 lg:py-36"
    >
      <div className="container-editorial">
        <div
          className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-6 sm:mb-14 sm:gap-6 sm:pb-8 md:flex-row md:items-end"
          data-dept-reveal
        >
          <h2 className="font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl">
            Departemen Kami
          </h2>
          <p className="max-w-[42ch] text-[14.5px] leading-[1.65] text-ink-muted sm:text-[15.5px]">
            Empat pilar kreatif yang saling melengkapi. Pilih salah satu
            departemen untuk membuka detailnya.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Interactive Expandable Rows */}
          <div className="divide-y divide-line border-y border-line lg:col-span-6">
            {departmentsData.map((dept) => {
              const Icon = deptIcons[dept.id];
              const isActive = dept.id === activeId;
              return (
                <div key={dept.id} data-dept-reveal>
                  <button
                    type="button"
                    onClick={() => handleToggle(dept.id)}
                    aria-expanded={isActive}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left focus:outline-none focus-visible:bg-accent-soft/50 sm:py-6"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                          isActive
                            ? "bg-accent text-white"
                            : "border border-line bg-surface text-accent"
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                      <div>
                        <h3
                          className={`font-display text-xl font-bold tracking-tight sm:text-[26px] ${
                            isActive ? "text-accent" : "text-ink"
                          }`}
                        >
                          {dept.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-ink-subtle sm:text-sm">
                          {dept.leadSummary}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-ink-subtle transition-transform duration-300 ${
                        isActive ? "rotate-180 text-accent" : ""
                      }`}
                      strokeWidth={2}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key={`${dept.id}-content`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-4 pb-6 pl-0 sm:pl-[60px]">
                          <p className="max-w-[48ch] text-[14.5px] leading-[1.7] text-ink-muted sm:text-[15.5px]">
                            {dept.description}
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {dept.focusAreas.map((area) => (
                              <span
                                key={area}
                                className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink"
                              >
                                {area}
                              </span>
                            ))}
                          </div>

                          {/* Mobile-only image preview */}
                          <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line lg:hidden">
                            <Image
                              src={dept.image}
                              alt={`Ilustrasi ${dept.name}`}
                              fill
                              className="object-cover"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Desktop Dynamic Preview Canvas */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block" data-dept-reveal>
            <div className="overflow-hidden rounded-[28px] border border-line bg-surface shadow-[var(--shadow-soft)]">
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-bg-soft">
                <AnimatePresence mode="wait">
                  {activeDept ? (
                    <motion.div
                      key={activeDept.id}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={activeDept.image}
                        alt={`Visual departemen ${activeDept.name}`}
                        fill
                        className="object-cover"
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="dept-empty-state"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex h-full w-full flex-col items-center justify-center gap-4 p-10 text-center"
                    >
                      <div className="relative h-20 w-28 opacity-85">
                        <Image
                          src={brandInfo.logoPath}
                          alt={`Logo ${brandInfo.name}`}
                          fill
                          className="object-contain"
                          style={{ filter: "var(--logo-filter)" }}
                        />
                      </div>
                      <p className="max-w-[30ch] text-sm leading-relaxed text-ink-muted">
                        Klik salah satu departemen di samping untuk melihat
                        visual, fokus kerja, dan pimpinannya.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-6 py-5">
                {activeDept ? (
                  <>
                    <div>
                      <p className="text-xs font-semibold text-accent">
                        {activeDept.shortLabel}
                      </p>
                      <p className="mt-0.5 font-display text-xl font-bold text-ink">
                        {activeDept.name}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeDept.leaders.map((leader) => (
                        <span
                          key={`${activeDept.id}-${leader.name}`}
                          className="rounded-full bg-accent-soft px-3.5 py-1.5 text-xs font-semibold text-accent"
                        >
                          {leader.role}: {leader.name}
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="flex w-full items-center justify-between text-sm">
                    <span className="font-display font-semibold text-ink">
                      4 Departemen Aktif
                    </span>
                    <span className="text-xs font-medium text-ink-subtle">
                      Fotografi &middot; Videografi &middot; MnD &middot; Pers
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
