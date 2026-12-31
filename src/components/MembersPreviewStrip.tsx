"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Users } from "lucide-react";
import { allMembersData, membersData } from "@/data/multimediaData";

export function MembersPreviewStrip() {
  const previewPhotos = membersData.slice(0, 5);
  const totalMembers = allMembersData.length;

  return (
    <div className="container-editorial pb-16 sm:pb-24 lg:pb-28 -mt-6 sm:-mt-10 lg:-mt-20">
      <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] border border-line bg-bg-soft p-6 sm:flex-row sm:items-center sm:rounded-[28px] sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          {/* Avatar Stack */}
          <div className="flex -space-x-3" aria-hidden="true">
            {previewPhotos.map((m) => (
              <div
                key={m.id}
                className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-bg-soft bg-surface sm:h-12 sm:w-12"
              >
                <Image
                  src={m.photo}
                  alt={m.nickname}
                  fill
                  sizes="48px"
                  className="object-cover object-top"
                />
              </div>
            ))}
            <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-bg-soft bg-accent text-xs font-bold text-white sm:h-12 sm:w-12">
              +{Math.max(0, totalMembers - previewPhotos.length)}
            </div>
          </div>

          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
              <Users className="h-3.5 w-3.5" strokeWidth={2} />
              <span>{totalMembers} Anggota Aktif</span>
            </p>
            <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
              Kenalan dengan seluruh anggota kami
            </h3>
          </div>
        </div>

        <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
          <Link
            href="/anggota"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-[14px] font-semibold text-white hover:bg-accent-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:w-auto"
          >
            <span>Lihat Semua Anggota</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              strokeWidth={2.2}
            />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
