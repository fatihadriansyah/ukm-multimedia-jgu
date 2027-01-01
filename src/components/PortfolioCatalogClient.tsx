"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Layers, Play } from "lucide-react";
import {
  getMembersWithPortfolio,
  type PortfolioWork,
} from "@/data/portfolioData";

function getAspectClass(work: PortfolioWork): string {
  if (work.videoFormat === "vertical" || work.aspect === "portrait") {
    return "aspect-[9/16]";
  }
  if (work.aspect === "square") {
    return "aspect-square";
  }
  return "aspect-[16/9]";
}

function buildMarqueeHalf(works: PortfolioWork[]): PortfolioWork[] {
  if (works.length === 0) return [];
  const minItems = 6;
  const repeatCount = Math.ceil(minItems / works.length);
  const half: PortfolioWork[] = [];
  for (let i = 0; i < repeatCount; i++) {
    half.push(...works);
  }
  return half;
}

function MemberMarqueeRow({
  member,
  works,
  direction,
}: {
  member: {
    id: string;
    nickname: string;
    major: string;
    photo?: string;
    departmentLabel: string;
  };
  works: PortfolioWork[];
  direction: "right" | "left";
}) {
  const half = buildMarqueeHalf(works);
  const loopItems = [...half, ...half];
  const durationSeconds = Math.max(26, half.length * 6);

  return (
    <article className="space-y-6 sm:space-y-7">
      {/* Header Row: Foto + Nama Besar + Jurusan | Tombol Lihat Lebih Banyak */}
      <div className="container-editorial flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-5 sm:gap-7">
          <Link
            href={`/portofolio/${member.id}`}
            className="group relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-[16px] border border-line bg-bg-soft shadow-[var(--shadow-soft)] sm:w-28 md:w-32"
          >
            {member.photo ? (
              <Image
                src={member.photo}
                alt={`Foto ${member.nickname}`}
                fill
                sizes="(max-width: 640px) 96px, 128px"
                className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center font-display text-3xl font-bold text-accent">
                {member.nickname.slice(0, 2).toUpperCase()}
              </span>
            )}
          </Link>

          <div className="min-w-0">
            <Link
              href={`/portofolio/${member.id}`}
              className="group inline-block focus:outline-none"
            >
              <h2 className="font-display text-3xl font-bold leading-[1.02] tracking-[-0.03em] text-ink transition-colors group-hover:text-accent sm:text-4xl md:text-5xl">
                {member.nickname}
              </h2>
            </Link>
            <p className="mt-1.5 text-sm font-medium text-ink-muted sm:text-base">
              {member.major}
            </p>
          </div>
        </div>

        <Link
          href={`/portofolio/${member.id}`}
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-soft)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-accent-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:px-7 sm:py-3"
        >
          Lihat Lebih Banyak
        </Link>
      </div>

      {/* Horizontal Auto-Scrolling Portfolio Strip (selang-seling kanan / kiri) */}
      <div className="container-editorial">
        <div className="portfolio-marquee-viewport overflow-hidden py-1">
          <div
            className={
              direction === "right"
                ? "portfolio-marquee-right"
                : "portfolio-marquee-left"
            }
            style={{ animationDuration: `${durationSeconds}s` }}
          >
            {loopItems.map((work, idx) => (
              <Link
                key={`${member.id}-${work.id}-${idx}`}
                href={`/portofolio/${member.id}`}
                aria-label={`${work.title} oleh ${member.nickname}`}
                className={`group relative mr-4 block h-[180px] shrink-0 overflow-hidden rounded-[16px] border border-line bg-bg-soft transition-colors duration-300 hover:border-accent/60 sm:mr-5 sm:h-[215px] md:h-[235px] ${getAspectClass(
                  work
                )}`}
              >
                <Image
                  src={work.coverImage}
                  alt={`${work.title} — ${work.category}`}
                  fill
                  sizes="(max-width: 640px) 280px, 420px"
                  className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />

                {/* Subtle hover overlay with work title & category */}
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/75 via-black/10 to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="w-fit rounded-full border border-white/20 bg-black/55 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                    {work.category === "Pers" && work.persRole
                      ? `Pers · ${work.persRole}`
                      : work.category}
                  </span>
                  <p className="line-clamp-2 font-display text-sm font-bold leading-tight text-white">
                    {work.title}
                  </p>
                </div>

                {/* Subtle play icon for video items */}
                {work.category === "Videografi" && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 group-hover:opacity-0"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-md">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </span>
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export function PortfolioCatalogClient() {
  const allCreators = getMembersWithPortfolio();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  return (
    <section className="bg-bg pb-24 pt-28 sm:pb-32 sm:pt-36">
      {/* Heading */}
      <div className="container-editorial">
        <div className="mb-12 border-b border-line pb-8 sm:mb-16 sm:pb-10">
          <Link
            href="/#portofolio"
            className="group mb-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-accent"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
              strokeWidth={2}
            />
            <span>Kembali ke Beranda</span>
          </Link>

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                <Layers className="h-3.5 w-3.5" strokeWidth={2.2} />
                <span>Katalog Kreator</span>
              </p>
              <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-ink sm:text-6xl">
                Portofolio Anggota
              </h1>
            </div>

            <p className="max-w-[42ch] text-[15px] leading-[1.68] text-ink-muted">
              Kumpulan karya lintas departemen dari {allCreators.length} anggota
              — fotografi, videografi, desain, hingga pers.
            </p>
          </div>
        </div>
      </div>

      {/* Alternating Auto-Sliding Rows for Every Creator */}
      <div className="space-y-16 sm:space-y-20">
        {allCreators.map((entry, idx) => (
          <MemberMarqueeRow
            key={entry.member.id}
            member={entry.member}
            works={entry.works}
            // Anggota 1 (index 0) ke kanan, anggota 2 (index 1) ke kiri, dst.
            direction={idx % 2 === 0 ? "right" : "left"}
          />
        ))}
      </div>
    </section>
  );
}
