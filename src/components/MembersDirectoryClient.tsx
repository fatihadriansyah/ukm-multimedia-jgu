"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  allMembersData,
  brandInfo,
  type DepartmentKey,
  type RosterMemberItem,
} from "@/data/multimediaData";

const departmentOrder: {
  key: DepartmentKey;
  title: string;
  subtitle: string;
}[] = [
  {
    key: "BPH",
    title: "Badan Pengurus Harian",
    subtitle: "Penggerak utama dan koordinasi organisasi",
  },
  {
    key: "Fotografi",
    title: "Departemen Fotografi",
    subtitle: "Liputan, hunting tematik, dan kurasi visual",
  },
  {
    key: "Videografi",
    title: "Departemen Videografi",
    subtitle: "Aftermovie, sinematografi, dan penyuntingan",
  },
  {
    key: "MnD",
    title: "Departemen Media & Desain",
    subtitle: "Identitas grafis, poster, dan konten digital",
  },
  {
    key: "Pers",
    title: "Departemen Pers",
    subtitle: "Liputan berita, wawancara, dan narasi publikasi",
  },
];

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function RosterCard({ member }: { member: RosterMemberItem }) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[16px] border border-line bg-surface shadow-[var(--shadow-soft)] hover:border-accent/50 sm:rounded-[20px]">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-bg-soft">
        {member.photo ? (
          <Image
            src={member.photo}
            alt={`Foto ${member.nickname} — ${member.departmentLabel}`}
            fill
            sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 18vw"
            className="object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-accent-soft to-bg-soft p-3 text-center">
            <span className="font-display text-2xl font-bold tracking-tight text-accent sm:text-4xl">
              {getInitials(member.nickname)}
            </span>
            <span className="text-[10px] font-medium text-ink-subtle sm:text-[11px]">
              Foto menyusul
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-center p-2.5 text-center sm:p-4 sm:text-left">
        <h3 className="truncate font-display text-[13px] font-bold leading-tight tracking-tight text-ink sm:text-[17px]">
          {member.nickname}
        </h3>
        <p className="mt-0.5 line-clamp-2 text-[10px] font-semibold leading-snug text-accent sm:text-xs">
          {member.major}
        </p>
      </div>
    </article>
  );
}

export function MembersDirectoryClient() {
  useEffect(() => {
    // Pastikan halaman anggota selalu terbuka dari paling atas
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  return (
    <section className="bg-bg pb-20 pt-28 sm:pb-28 sm:pt-36">
      <div className="container-editorial">
        {/* Top Back Link & Heading */}
        <div className="mb-12 border-b border-line pb-8 sm:mb-16 sm:pb-10">
          <Link
            href="/#pengurus"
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
              <p className="text-sm font-semibold text-accent">
                {brandInfo.name} &middot; {brandInfo.cabinetName}
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-ink sm:text-6xl">
                Seluruh Anggota
              </h1>
            </div>
            <p className="max-w-[40ch] text-[15px] leading-[1.68] text-ink-muted">
              Menampilkan {allMembersData.length} anggota yang tergabung dalam
              Badan Pengurus Harian dan empat departemen kreatif.
            </p>
          </div>
        </div>

        {/* Grouped Department Sections */}
        <div className="space-y-14 sm:space-y-20">
          {departmentOrder.map((dept) => {
            const group = allMembersData.filter((m) => m.department === dept.key);
            if (group.length === 0) return null;

            return (
              <div key={dept.key} className="space-y-5 sm:space-y-7">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-end">
                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                      {dept.title}
                    </h2>
                    <p className="mt-1 text-sm text-ink-muted">{dept.subtitle}</p>
                  </div>
                  <span className="text-xs font-semibold text-accent">
                    {group.length} orang
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-5 lg:grid-cols-5 xl:grid-cols-6">
                  {group.map((member) => (
                    <RosterCard key={member.id} member={member} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Back Button */}
        <div className="mt-14 flex justify-center border-t border-line pt-10 sm:mt-16">
          <Link
            href="/#pengurus"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-[14.5px] font-semibold text-white shadow-[var(--shadow-soft)] hover:bg-accent-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
              strokeWidth={2.2}
            />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
