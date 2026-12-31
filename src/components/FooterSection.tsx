"use client";

import Image from "next/image";
import { Mail, MapPin, ArrowUpRight, ArrowUp } from "lucide-react";
import { brandInfo, navItems } from "@/data/multimediaData";

export function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="kontak"
      className="border-t border-line bg-bg pb-10 pt-14 sm:pb-12 sm:pt-24"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-10 pb-10 sm:gap-12 sm:pb-16 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="relative h-11 w-14 shrink-0">
                <Image
                  src={brandInfo.logoPath}
                  alt={`Logo ${brandInfo.name}`}
                  fill
                  className="object-contain"
                  style={{ filter: "var(--logo-filter)" }}
                />
              </span>
              <div>
                <p className="font-display text-lg font-bold tracking-tight text-ink">
                  {brandInfo.name}
                </p>
                <p className="text-xs font-medium text-ink-subtle">
                  {brandInfo.university}
                </p>
              </div>
            </div>

            <p className="max-w-[38ch] text-[15px] leading-[1.7] text-ink-muted">
              {brandInfo.cabinetName} ({brandInfo.cabinetFull}). Wadah kolaborasi
              mahasiswa di bidang fotografi, videografi, media &amp; desain, dan pers.
            </p>

            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full bg-accent-soft px-3.5 py-1.5 text-accent">
                {brandInfo.hashtag}
              </span>
              <span className="rounded-full border border-line px-3.5 py-1.5 text-ink">
                #{brandInfo.tagline}
              </span>
            </div>
          </div>

          {/* Navigation Column (Desktop only) */}
          <div className="hidden lg:col-span-3 lg:block">
            <h3 className="mb-4 text-sm font-semibold text-ink">Navigasi</h3>
            <ul className="space-y-3 text-[15px] text-ink-muted">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-accent focus:outline-none focus-visible:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#filosofi-logo"
                  className="hover:text-accent focus:outline-none focus-visible:underline"
                >
                  Filosofi Logo
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-4 lg:col-span-4">
            <h3 className="text-sm font-semibold text-ink">Kontak &amp; Jejaring</h3>
            <ul className="space-y-3.5 text-[15px] text-ink-muted">
              <li>
                <a
                  href={brandInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 hover:text-accent"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-[18px] w-[18px] shrink-0 text-accent"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>{brandInfo.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${brandInfo.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-accent"
                >
                  <Mail className="h-[18px] w-[18px] shrink-0 text-accent" strokeWidth={1.9} />
                  <span>{brandInfo.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent" strokeWidth={1.9} />
                <span className="leading-[1.6]">{brandInfo.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-xs text-ink-subtle sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {brandInfo.name} &mdash;{" "}
            {brandInfo.cabinetName}. Seluruh hak cipta dilindungi.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 font-semibold text-ink hover:border-accent hover:text-accent"
          >
            Kembali ke atas
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
        </div>
      </div>
    </footer>
  );
}
