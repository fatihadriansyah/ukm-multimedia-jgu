"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Sun, Moon, Menu, X } from "lucide-react";
import { brandInfo, navItems } from "@/data/multimediaData";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
        <div
          className={`relative mx-auto flex max-w-[1260px] items-center justify-between overflow-hidden rounded-full border px-4 py-2.5 sm:px-6 ${
            scrolled
              ? "shadow-[var(--shadow-soft)] backdrop-blur-xl"
              : "backdrop-blur-md"
          }`}
          style={{
            backgroundColor: "var(--nav-bg)",
            borderColor: "var(--nav-border)",
          }}
        >
          {/* Brand Logo */}
          <Link
            href="/#beranda"
            className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full pr-2"
            aria-label="Beranda UKM Multimedia JGU"
          >
            <span className="relative h-8 w-11 shrink-0">
              <Image
                src={brandInfo.logoPath}
                alt={`Logo ${brandInfo.name}`}
                fill
                priority
                className="object-contain"
                style={{ filter: "var(--logo-filter)" }}
              />
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-ink sm:text-[15px]">
              Multimedia <span className="text-accent">JGU</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-1 md:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-[14px] font-medium text-ink-muted hover:bg-accent-soft hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls: Theme Toggle & Mobile Menu */}
          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={toggleTheme}
              aria-label={
                mounted && theme === "dark"
                  ? "Aktifkan mode terang"
                  : "Aktifkan mode gelap"
              }
              title={
                mounted && theme === "dark"
                  ? "Ganti ke Light Mode (Putih & Biru)"
                  : "Ganti ke Dark Mode (Hitam & Ungu)"
              }
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mounted && theme === "dark" ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center justify-center"
                  >
                    <Sun className="h-[18px] w-[18px]" strokeWidth={1.9} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 60, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -60, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center justify-center"
                  >
                    <Moon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <Link
              href="/#kontak"
              className="hidden rounded-full bg-accent px-4 py-2 text-[13.5px] font-semibold text-white hover:bg-accent-dark lg:inline-flex"
            >
              Kontak
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink md:hidden"
            >
              {mobileOpen ? (
                <X className="h-[18px] w-[18px]" strokeWidth={2} />
              ) : (
                <Menu className="h-[18px] w-[18px]" strokeWidth={2} />
              )}
            </button>
          </div>

          {/* Scroll Progress Indicator */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent"
          />
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-bg px-6 pb-10 pt-28 md:hidden"
          >
            <nav className="flex flex-col gap-2" aria-label="Navigasi seluler">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  className="border-b border-line py-4 font-display text-3xl font-semibold tracking-tight text-ink hover:text-accent"
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href="/#kontak"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.35 }}
                className="py-4 font-display text-3xl font-semibold tracking-tight text-accent"
              >
                Kontak
              </motion.a>
            </nav>

            <div className="space-y-1 text-sm text-ink-muted">
              <p className="font-semibold text-ink">{brandInfo.cabinetName}</p>
              <p>{brandInfo.university}</p>
              <p className="text-accent">{brandInfo.instagramHandle}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
