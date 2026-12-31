"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { brandInfo } from "@/data/multimediaData";

gsap.registerPlugin(ScrollTrigger);

export function JoinCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const whatsappUrl = `https://wa.me/${brandInfo.whatsappNumber}?text=${encodeURIComponent(
    brandInfo.whatsappMessage
  )}`;

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-cta-reveal]", {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMagneticMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    setOffset({ x, y });
  };

  const handleMagneticLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <section
      id="gabung"
      ref={sectionRef}
      className="bg-bg py-20 sm:py-28 lg:py-32"
    >
      <div className="container-editorial">
        <div
          className="relative overflow-hidden rounded-[32px] border border-line bg-bg-soft px-7 py-14 sm:px-14 sm:py-20 lg:px-20 lg:py-24"
        >
          {/* Subtle ambient radial tint matching active theme */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl"
            style={{ backgroundColor: "var(--accent-soft)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full blur-3xl"
            style={{ backgroundColor: "var(--accent-soft)" }}
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-[580px] space-y-5">
              <p
                data-cta-reveal
                className="text-sm font-semibold text-accent"
              >
                Terbuka untuk Mahasiswa {brandInfo.university}
              </p>

              <h2
                data-cta-reveal
                className="font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.03em] text-ink"
              >
                Siap berkarya bersama{" "}
                <span className="text-accent">{brandInfo.cabinetName}</span>?
              </h2>

              <p
                data-cta-reveal
                className="max-w-[46ch] text-[15.5px] leading-[1.7] text-ink-muted sm:text-[16.5px]"
              >
                Entah kamu suka memotret, menyunting video, merancang visual,
                atau menulis cerita — selalu ada ruang untuk belajar dan tumbuh
                bareng tim kami. Hubungi Humas untuk info bergabung.
              </p>
            </div>

            <div
              data-cta-reveal
              className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-end"
            >
              <motion.a
                ref={btnRef}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                animate={{ x: offset.x, y: offset.y }}
                transition={{ type: "spring", stiffness: 260, damping: 20, mass: 0.5 }}
                whileTap={{ scale: 0.96 }}
                className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-[15px] font-semibold text-white shadow-[var(--shadow-soft)] hover:bg-accent-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2} />
                <span>Hubungi Humas</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={2.2}
                />
              </motion.a>

              <p className="text-xs font-medium text-ink-subtle">
                WhatsApp Humas &middot;{" "}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-muted underline-offset-4 hover:text-accent hover:underline"
                >
                  {brandInfo.whatsappDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
