"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import {
  getLatestPortfolioMembers,
  getMembersWithPortfolio,
} from "@/data/portfolioData";

export function PortfolioPreviewSection() {
  const latestMembers = getLatestPortfolioMembers(6);
  const totalCreators = getMembersWithPortfolio().length;

  if (latestMembers.length === 0) return null;

  return (
    <section
      id="portofolio"
      className="relative bg-bg py-20 sm:py-28 lg:py-32"
    >
      <div className="container-editorial">
        {/* Heading */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              <Layers className="h-3.5 w-3.5" strokeWidth={2.2} />
              <span>Karya & Portofolio</span>
            </p>
            <h2 className="font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl">
              Portofolio Terbaru
            </h2>
          </div>

          <p className="max-w-[44ch] text-[15px] leading-[1.68] text-ink-muted">
            Enam anggota dengan pembaruan karya terbaru dari fotografi,
            videografi, desain, hingga pers — bebas lintas departemen.
          </p>
        </div>

        {/* Grid 6 Anggota Terbaru */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {latestMembers.map((entry, idx) => (
            <motion.div
              key={entry.member.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                href={`/portofolio/${entry.member.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-surface shadow-[var(--shadow-soft)] hover:border-accent/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {/* Thumbnail Karya Terbaru */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-soft">
                  <Image
                    src={entry.latestWork.coverImage}
                    alt={`${entry.latestWork.title} oleh ${entry.member.nickname}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur-md transition-colors duration-300 group-hover:bg-accent group-hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                  </span>

                  {/* Category Chips on Bottom Left */}
                  <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                    {entry.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full border border-white/20 bg-black/55 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-md"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Identitas Anggota & Info Karya */}
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div className="flex items-center gap-3.5">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-line bg-bg-soft">
                      {entry.member.photo ? (
                        <Image
                          src={entry.member.photo}
                          alt={`Foto ${entry.member.nickname}`}
                          fill
                          sizes="48px"
                          className="object-cover object-top"
                        />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center font-display text-sm font-bold text-accent">
                          {entry.member.nickname.slice(0, 2).toUpperCase()}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-display text-lg font-bold tracking-tight text-ink">
                        {entry.member.nickname}
                      </h3>
                      <p className="truncate text-xs font-medium text-ink-muted">
                        {entry.member.major}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-line pt-3 text-xs">
                    <span className="truncate pr-2 font-medium text-ink-subtle">
                      Terbaru:{" "}
                      <span className="text-ink-muted">
                        {entry.latestWork.title}
                      </span>
                    </span>
                    <span className="shrink-0 font-semibold text-accent">
                      {entry.works.length} karya
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Tombol Lihat Semua Portofolio */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/portofolio"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-[14.5px] font-semibold text-white shadow-[var(--shadow-soft)] hover:bg-accent-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <span>
                Lihat Semua Portofolio
                {totalCreators > 6 ? ` (${totalCreators})` : ""}
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={2.2}
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
