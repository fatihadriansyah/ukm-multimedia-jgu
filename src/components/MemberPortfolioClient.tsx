"use client";

import { useEffect, useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  X,
  Play,
  Layers,
  Calendar,
  MapPin,
  Wrench,
  ExternalLink,
} from "lucide-react";
import {
  type MemberPortfolioSummary,
  type PortfolioCategory,
  type PortfolioWork,
} from "@/data/portfolioData";

const categoryMeta: Record<
  PortfolioCategory,
  { title: string; subtitle: string }
> = {
  Fotografi: {
    title: "Fotografi",
    subtitle: "Kumpulan tangkapan kamera dan eksplorasi visual",
  },
  Videografi: {
    title: "Videografi",
    subtitle: "Short movie, aftermovie, reels, dan motion graphics",
  },
  Desain: {
    title: "Desain",
    subtitle: "Poster, feed, branding, dan karya visual grafis",
  },
  Pers: {
    title: "Pers / Jurnalistik",
    subtitle: "Pengalaman MC, wawancara, dan liputan pers",
  },
};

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

export function MemberPortfolioClient({
  portfolio,
}: {
  portfolio: MemberPortfolioSummary;
}) {
  const { member, works, categories } = portfolio;
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory | null>(null);
  const [selectedWorkId, setSelectedWorkId] = useState<string | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  // Kelompokkan hanya kategori yang benar-benar dimiliki anggota
  const categorySections = useMemo(
    () =>
      categories
        .map((cat) => ({
          category: cat,
          meta: categoryMeta[cat],
          items: works.filter((w) => w.category === cat),
        }))
        .filter((section) => section.items.length > 0),
    [categories, works]
  );

  const modalWorkList = useMemo(
    () =>
      selectedCategory
        ? works.filter((w) => w.category === selectedCategory)
        : works,
    [selectedCategory, works]
  );

  const selectedIndex = useMemo(
    () =>
      selectedWorkId
        ? modalWorkList.findIndex((w) => w.id === selectedWorkId)
        : -1,
    [selectedWorkId, modalWorkList]
  );

  const selectedWork = selectedIndex >= 0 ? modalWorkList[selectedIndex] : null;

  const openModal = (work: PortfolioWork) => {
    setSelectedCategory(work.category);
    setSelectedWorkId(work.id);
    setSlideIndex(0);
  };

  const closeModal = () => {
    setSelectedWorkId(null);
    setSelectedCategory(null);
    setSlideIndex(0);
  };

  const goPrevWork = () => {
    if (modalWorkList.length <= 1 || selectedIndex < 0) return;
    const prevIdx =
      (selectedIndex - 1 + modalWorkList.length) % modalWorkList.length;
    setSelectedWorkId(modalWorkList[prevIdx].id);
    setSlideIndex(0);
  };

  const goNextWork = () => {
    if (modalWorkList.length <= 1 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % modalWorkList.length;
    setSelectedWorkId(modalWorkList[nextIdx].id);
    setSlideIndex(0);
  };

  // Keyboard navigation & scroll lock for modal
  useEffect(() => {
    if (!selectedWork) return;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") goPrevWork();
      if (e.key === "ArrowRight") goNextWork();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedWorkId, selectedIndex, modalWorkList.length]);

  const modalSlides =
    selectedWork?.slides && selectedWork.slides.length > 0
      ? selectedWork.slides
      : selectedWork
        ? [selectedWork.coverImage]
        : [];

  return (
    <section className="bg-bg pb-24 pt-28 sm:pb-32 sm:pt-36">
      <div className="container-editorial">
        {/* Top Back Link */}
        <Link
          href="/portofolio"
          className="group mb-8 inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-accent"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            strokeWidth={2}
          />
          <span>Semua Portofolio</span>
        </Link>

        {/* Editorial Member Hero */}
        <div className="mb-14 flex flex-col items-start gap-7 border-b border-line pb-10 sm:mb-16 sm:flex-row sm:items-center sm:gap-10 sm:pb-12">
          {/* Portrait Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] w-36 shrink-0 overflow-hidden rounded-[22px] border border-line bg-bg-soft shadow-[var(--shadow-soft)] sm:w-44 md:w-52"
          >
            {member.photo ? (
              <Image
                src={member.photo}
                alt={`Foto ${member.nickname}`}
                fill
                priority
                sizes="(max-width: 640px) 144px, 208px"
                className="object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent-soft to-bg-soft font-display text-5xl font-bold text-accent">
                {member.nickname.slice(0, 2).toUpperCase()}
              </div>
            )}
          </motion.div>

          {/* Big Name + Major + Category Chips */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 flex-1"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {member.role ? `${member.role} • ` : ""}
              {member.departmentLabel}
            </p>
            <h1 className="mt-2 font-display text-5xl font-bold leading-[0.98] tracking-[-0.035em] text-ink sm:text-6xl lg:text-7xl">
              {member.nickname}
            </h1>
            <p className="mt-3 text-base font-medium text-ink-muted sm:text-lg">
              {member.major}
            </p>

            {/* Info Kategori yang Dimiliki */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1 text-xs font-semibold text-accent"
                >
                  {categoryMeta[cat].title}
                </span>
              ))}
              <span className="ml-1 text-xs font-medium text-ink-subtle">
                {works.length} karya terkumpul
              </span>
            </div>
          </motion.div>
        </div>

        {/* Category Sections — Infinite Alternating Horizontal Marquees */}
        <div className="space-y-16 sm:space-y-20">
          {categorySections.map((section, idx) => {
            const half = buildMarqueeHalf(section.items);
            const loopItems = [...half, ...half];
            const durationSeconds = Math.max(26, half.length * 6);
            const direction = idx % 2 === 0 ? "right" : "left";

            return (
              <section key={section.category} className="space-y-6">
                {/* Category Heading */}
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-end">
                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                      {section.meta.title}
                    </h2>
                    <p className="mt-1 text-sm text-ink-muted">
                      {section.meta.subtitle}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-accent">
                    {section.items.length} karya
                  </span>
                </div>

                {/* Infinite Auto-Scrolling Strip */}
                <div className="portfolio-marquee-viewport overflow-hidden py-1">
                  <div
                    className={
                      direction === "right"
                        ? "portfolio-marquee-right"
                        : "portfolio-marquee-left"
                    }
                    style={{ animationDuration: `${durationSeconds}s` }}
                  >
                    {loopItems.map((work, itemIdx) => (
                      <button
                        key={`${section.category}-${work.id}-${itemIdx}`}
                        type="button"
                        onClick={() => openModal(work)}
                        aria-label={`Lihat detail ${work.title}`}
                        className={`group relative mr-4 block h-[200px] shrink-0 overflow-hidden rounded-[18px] border border-line bg-bg-soft text-left transition-colors duration-300 hover:border-accent/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:mr-5 sm:h-[240px] md:h-[265px] ${getAspectClass(
                          work
                        )}`}
                      >
                        <Image
                          src={work.coverImage}
                          alt={`${work.title} — ${section.meta.title}`}
                          fill
                          sizes="(max-width: 640px) 300px, 460px"
                          className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                        />

                        {/* Hover Overlay with Title & Sub-badge */}
                        <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/80 via-black/15 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <div className="flex items-center gap-1.5">
                            {work.persRole && (
                              <span className="rounded-full border border-white/20 bg-black/55 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                                {work.persRole}
                              </span>
                            )}
                            {work.duration && (
                              <span className="rounded-full bg-black/65 px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                                {work.duration}
                              </span>
                            )}
                            {work.slides && work.slides.length > 1 && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-semibold text-white">
                                <Layers className="h-3 w-3" />
                                {work.slides.length}
                              </span>
                            )}
                          </div>
                          <div>
                            <p className="line-clamp-2 font-display text-sm font-bold leading-snug text-white sm:text-base">
                              {work.title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-white/80">
                              {work.dateLabel}
                            </p>
                          </div>
                        </div>

                        {/* Subtle Play Indicator for Video */}
                        {work.category === "Videografi" && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 group-hover:opacity-0"
                          >
                            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-ink shadow-md">
                              <Play className="ml-0.5 h-4 w-4 fill-current" />
                            </span>
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox / Theatre Modal */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            style={{ backgroundColor: "var(--modal-backdrop)" }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedWork.title}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[26px] border border-line bg-surface shadow-2xl lg:flex-row"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeModal}
                aria-label="Tutup preview"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur-md hover:bg-accent hover:text-white"
              >
                <X className="h-4 w-4" strokeWidth={2.2} />
              </button>

              {/* Media Viewer */}
              <div className="relative flex min-h-[260px] flex-1 items-center justify-center bg-bg-soft sm:min-h-[380px] lg:min-h-[520px]">
                <Image
                  src={modalSlides[slideIndex] ?? selectedWork.coverImage}
                  alt={selectedWork.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-contain"
                />

                {/* Carousel Slide Switcher */}
                {modalSlides.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex(
                          (slideIndex - 1 + modalSlides.length) %
                            modalSlides.length
                        )
                      }
                      aria-label="Slide sebelumnya"
                      className="rounded-full p-0.5 hover:bg-white/20"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <span>
                      {slideIndex + 1} / {modalSlides.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex((slideIndex + 1) % modalSlides.length)
                      }
                      aria-label="Slide berikutnya"
                      className="rounded-full p-0.5 hover:bg-white/20"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}

                {/* Prev / Next Work Buttons */}
                {modalWorkList.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrevWork}
                      aria-label="Karya sebelumnya"
                      className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface/85 text-ink backdrop-blur-md hover:bg-accent hover:text-white"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNextWork}
                      aria-label="Karya berikutnya"
                      className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface/85 text-ink backdrop-blur-md hover:bg-accent hover:text-white"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Detail Panel */}
              <div className="flex w-full shrink-0 flex-col justify-between gap-6 overflow-y-auto p-6 sm:p-8 lg:w-[340px]">
                <div>
                  <span className="inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                    {selectedWork.category === "Pers" && selectedWork.persRole
                      ? `Pers · ${selectedWork.persRole}`
                      : categoryMeta[selectedWork.category].title}
                  </span>

                  <h2 className="mt-3 font-display text-2xl font-bold leading-snug tracking-tight text-ink">
                    {selectedWork.title}
                  </h2>

                  {selectedWork.eventOrSubject && (
                    <p className="mt-1 text-sm font-medium text-ink-muted">
                      {selectedWork.eventOrSubject}
                    </p>
                  )}

                  <p className="mt-4 text-[14.5px] leading-[1.68] text-ink-muted">
                    {selectedWork.description}
                  </p>

                  {selectedWork.highlightQuote && (
                    <blockquote className="mt-4 border-l-2 border-accent pl-3.5 text-sm italic text-ink-subtle">
                      &ldquo;{selectedWork.highlightQuote}&rdquo;
                    </blockquote>
                  )}

                  <dl className="mt-6 space-y-2.5 border-t border-line pt-5 text-xs">
                    <div className="flex items-center gap-2 text-ink-muted">
                      <Calendar className="h-3.5 w-3.5 text-accent" />
                      <span>{selectedWork.dateLabel}</span>
                    </div>
                    {selectedWork.location && (
                      <div className="flex items-center gap-2 text-ink-muted">
                        <MapPin className="h-3.5 w-3.5 text-accent" />
                        <span>{selectedWork.location}</span>
                      </div>
                    )}
                    {selectedWork.toolsOrGear && (
                      <div className="flex items-center gap-2 text-ink-muted">
                        <Wrench className="h-3.5 w-3.5 text-accent" />
                        <span>{selectedWork.toolsOrGear}</span>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="flex flex-col gap-2 border-t border-line pt-4">
                  {selectedWork.externalUrl && (
                    <a
                      href={selectedWork.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark"
                    >
                      <span>Buka Tautan Karya</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  <p className="text-center text-xs text-ink-subtle">
                    Karya {selectedIndex + 1} dari {modalWorkList.length}{" "}
                    &middot; {categoryMeta[selectedWork.category].title}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
