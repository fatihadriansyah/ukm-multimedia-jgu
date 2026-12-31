"use client";

import { useState, useEffect, useRef, type MouseEvent } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  X,
  Calendar,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import { activitiesData, type ActivityItem } from "@/data/multimediaData";

gsap.registerPlugin(ScrollTrigger);

const layoutClasses: Record<ActivityItem["layout"], string> = {
  featured: "md:col-span-7",
  tall: "md:col-span-5",
  compact: "md:col-span-5",
  wide: "md:col-span-7",
  full: "md:col-span-12",
};

const aspectClasses: Record<ActivityItem["layout"], string> = {
  featured: "md:aspect-[16/10]",
  tall: "md:aspect-[4/3.6]",
  compact: "md:aspect-[16/10]",
  wide: "md:aspect-[16/9]",
  full: "md:aspect-[21/9]",
};

function TiltActivityCard({
  activity,
  onSelect,
}: {
  activity: ActivityItem;
  onSelect: (item: ActivityItem) => void;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 7,
      rotateY: (x - 0.5) * 7,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      data-activity-card
      style={{ perspective: 1000 }}
      className={layoutClasses[activity.layout]}
    >
      <button
        ref={cardRef}
        type="button"
        onClick={() => onSelect(activity)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: "transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)",
          transformStyle: "preserve-3d",
        }}
        className="group flex h-full w-full flex-row items-stretch overflow-hidden rounded-[18px] border border-line bg-surface text-left shadow-[var(--shadow-soft)] hover:border-accent/55 focus:outline-none focus-visible:bg-accent-soft/40 md:flex-col md:rounded-[26px]"
      >
        {/* Thumbnail: kecil & ringkas di kiri untuk mobile, penuh di atas untuk desktop */}
        <div
          className={`relative aspect-square w-[112px] shrink-0 overflow-hidden bg-bg-soft sm:w-[136px] md:w-full ${
            aspectClasses[activity.layout]
          }`}
        >
          <Image
            src={activity.coverImage}
            alt={activity.title}
            fill
            sizes="(max-width: 768px) 136px, 60vw"
            className="object-cover object-center"
          />
          <span className="hidden md:flex absolute right-4 top-4 h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur-md transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
          </span>
        </div>

        {/* Info: ringkas tanpa deskripsi di mobile, lengkap di desktop */}
        <div className="flex flex-1 flex-col justify-between gap-2 p-3.5 sm:p-4 md:gap-4 md:p-6">
          <div>
            <p className="text-[11px] font-semibold text-accent md:text-xs">
              {activity.date}
              <span className="hidden md:inline"> &middot; {activity.category}</span>
            </p>
            <h3 className="mt-1 line-clamp-2 font-display text-[15px] font-bold leading-snug tracking-tight text-ink sm:text-base md:mt-1.5 md:line-clamp-none md:text-[26px]">
              {activity.title}
            </h3>
            {/* Deskripsi disembunyikan di mobile — user baca di popup modal */}
            <p className="mt-2 hidden text-[14.5px] leading-[1.65] text-ink-muted md:block">
              {activity.summary}
            </p>
          </div>

          <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-ink-subtle md:text-xs">
            <span className="inline-flex min-w-0 items-center gap-1.5">
              <MapPin className="h-3 w-3 shrink-0 md:h-3.5 md:w-3.5" strokeWidth={2} />
              <span className="truncate">{activity.location}</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-accent md:hidden" strokeWidth={2.2} />
          </div>
        </div>
      </button>
    </div>
  );
}

export function ActivitiesSection() {
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-activity-card]", {
        y: 28,
        opacity: 0,
        duration: 0.7,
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

  // Keyboard navigation & scroll lock when lightbox modal is open
  useEffect(() => {
    if (!selectedActivity) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedActivity(null);
      } else if (e.key === "ArrowRight") {
        setGalleryIndex((prev) => (prev + 1) % selectedActivity.gallery.length);
      } else if (e.key === "ArrowLeft") {
        setGalleryIndex(
          (prev) =>
            (prev - 1 + selectedActivity.gallery.length) %
            selectedActivity.gallery.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedActivity]);

  const openActivity = (item: ActivityItem) => {
    setSelectedActivity(item);
    setGalleryIndex(0);
  };

  return (
    <section
      id="kegiatan"
      ref={sectionRef}
      className="bg-bg-soft py-16 sm:py-24 lg:py-36"
    >
      <div className="container-editorial">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-line pb-6 sm:mb-14 sm:gap-6 sm:pb-8 md:flex-row md:items-end">
          <h2 className="font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl">
            Kegiatan &amp; Dokumentasi
          </h2>
          <p className="max-w-[42ch] text-[14.5px] leading-[1.65] text-ink-muted sm:text-[15.5px]">
            Jejak perjalanan, eksplorasi lapangan, dan liputan bersama. Ketuk
            kartu untuk melihat rincian dan galeri foto.
          </p>
        </div>

        {/* Vertical Compact List on Mobile / Asymmetric Bento Grid on Desktop */}
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-12 md:gap-6">
          {activitiesData.map((activity) => (
            <TiltActivityCard
              key={activity.id}
              activity={activity}
              onSelect={openActivity}
            />
          ))}
        </div>
      </div>

      {/* Modal Detail & Lightbox */}
      <AnimatePresence>
        {selectedActivity && (
          <motion.div
            key="activity-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedActivity(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 backdrop-blur-sm sm:p-6"
            style={{ backgroundColor: "var(--modal-backdrop)" }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-activity-title"
          >
            <motion.div
              key="activity-modal-panel"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-[880px] overflow-y-auto rounded-[28px] border border-line bg-surface shadow-2xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedActivity(null)}
                aria-label="Tutup modal kegiatan"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur-md hover:bg-accent hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="h-5 w-5" strokeWidth={2} />
              </button>

              {/* Gallery Lightbox Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-soft">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${selectedActivity.id}-${galleryIndex}`}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={selectedActivity.gallery[galleryIndex].src}
                      alt={selectedActivity.gallery[galleryIndex].caption}
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {selectedActivity.gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryIndex(
                          (prev) =>
                            (prev - 1 + selectedActivity.gallery.length) %
                            selectedActivity.gallery.length
                        )
                      }
                      aria-label="Foto sebelumnya"
                      className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface/85 text-ink backdrop-blur-md hover:bg-accent hover:text-white sm:left-4 sm:h-10 sm:w-10"
                    >
                      <ChevronLeft className="h-5 w-5" strokeWidth={2} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryIndex(
                          (prev) => (prev + 1) % selectedActivity.gallery.length
                        )
                      }
                      aria-label="Foto berikutnya"
                      className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface/85 text-ink backdrop-blur-md hover:bg-accent hover:text-white sm:right-4 sm:h-10 sm:w-10"
                    >
                      <ChevronRight className="h-5 w-5" strokeWidth={2} />
                    </button>
                  </>
                )}

                {selectedActivity.gallery.length > 1 && (
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-full border border-line bg-surface/85 px-4 py-1.5 text-[11.5px] text-ink backdrop-blur-md sm:left-4 sm:right-4 sm:py-2 sm:text-xs">
                    <span className="truncate">
                      {selectedActivity.gallery[galleryIndex].caption}
                    </span>
                    <span className="shrink-0 font-semibold text-accent">
                      {galleryIndex + 1} / {selectedActivity.gallery.length}
                    </span>
                  </div>
                )}
              </div>

              {/* Detail Content */}
              <div className="space-y-4 p-5 sm:space-y-5 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-ink-muted sm:gap-4">
                  <span className="rounded-full bg-accent-soft px-3 py-1 text-accent">
                    {selectedActivity.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-accent" />
                    {selectedActivity.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-accent" />
                    {selectedActivity.location}
                  </span>
                </div>

                <h3
                  id="modal-activity-title"
                  className="font-display text-xl font-bold tracking-tight text-ink sm:text-3xl"
                >
                  {selectedActivity.title}
                </h3>

                <p className="text-[14.5px] leading-[1.7] text-ink-muted sm:text-[15.5px] sm:leading-[1.75]">
                  {selectedActivity.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs text-ink-subtle">
                  <span>Pelaksana: {selectedActivity.credits}</span>
                  <span className="hidden sm:inline">Tekan Esc untuk menutup</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
