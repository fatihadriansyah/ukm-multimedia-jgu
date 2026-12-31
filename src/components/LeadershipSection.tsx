"use client";

import { useState, useRef, useEffect, type MouseEvent } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { membersData, type MemberItem } from "@/data/multimediaData";

gsap.registerPlugin(ScrollTrigger);

function TiltMemberCard({ member }: { member: MemberItem }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 9,
      rotateY: (x - 0.5) * 9,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, active: false });
  };

  return (
    <article
      data-member-card
      className="group min-w-0"
      style={tilt.active ? { perspective: 900 } : undefined}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: tilt.active
            ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
            : undefined,
          transition: "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="flex h-full flex-col overflow-hidden rounded-[14px] border border-line bg-surface shadow-[var(--shadow-soft)] hover:border-accent/50 sm:rounded-[22px]"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-bg-soft">
          <Image
            src={member.photo}
            alt={`Foto ${member.nickname} — ${member.role}`}
            fill
            sizes="(max-width: 640px) 33vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-top"
          />
          <span className="hidden sm:inline-flex absolute left-3.5 top-3.5 rounded-full border border-line bg-surface/95 px-3 py-1 text-[11.5px] font-semibold text-ink">
            {member.division}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between p-2.5 text-center sm:p-5 sm:text-left">
          <div>
            <h3 className="truncate font-display text-[13px] font-bold leading-tight tracking-tight text-ink sm:text-2xl">
              {member.nickname}
            </h3>
            <p className="mt-0.5 line-clamp-2 text-[10px] font-semibold leading-snug text-accent sm:text-sm">
              {member.role}
            </p>
          </div>
          {/* Deskripsi hanya tampil di tablet/desktop */}
          <p className="mt-3 hidden text-[13.5px] leading-[1.6] text-ink-muted sm:block">
            {member.tagline}
          </p>
        </div>
      </div>
    </article>
  );
}

export function LeadershipSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const bphMembers = membersData.filter((m) => m.division === "BPH");
  const deptMembers = membersData.filter((m) => m.division !== "BPH");

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-member-card]", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="pengurus" ref={sectionRef} className="bg-bg py-16 sm:py-24 lg:py-36">
      <div className="container-editorial">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-6 sm:mb-14 sm:gap-6 sm:pb-8 md:flex-row md:items-end">
          <h2 className="font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl">
            Struktur Kepengurusan
          </h2>
          <p className="max-w-[44ch] text-[14.5px] leading-[1.65] text-ink-muted sm:text-[15.5px]">
            Penggerak kabinet BARAMEDIA yang merawat arah organisasi dan
            menjalankan empat departemen kreatif.
          </p>
        </div>

        {/* Badan Pengurus Harian */}
        <div className="space-y-4 sm:space-y-6">
          <h3 className="font-display text-base font-semibold tracking-tight text-accent sm:text-lg">
            Badan Pengurus Harian
          </h3>

          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-5">
            {bphMembers.map((member) => (
              <TiltMemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>

        {/* Kepala & Wakil Departemen */}
        <div className="mt-10 space-y-4 sm:mt-16 sm:space-y-6">
          <h3 className="font-display text-base font-semibold tracking-tight text-accent sm:text-lg">
            Kepala &amp; Wakil Departemen
          </h3>

          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-5">
            {deptMembers.map((member) => (
              <TiltMemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
