import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "UKM Multimedia JGU — BARAMEDIA | Jakarta Global University",
  description:
    "Profil resmi UKM Multimedia JGU (Jakarta Global University). Kabinet BARAMEDIA — Barisan Terdepan Multimedia. Fotografi, Videografi, Media & Desain, dan Pers.",
  keywords: [
    "UKM Multimedia JGU",
    "Jakarta Global University",
    "BARAMEDIA",
    "Straight to the Blue",
    "Fotografi",
    "Videografi",
    "Media dan Desain",
    "Pers Kampus",
  ],
};

// Script inisialisasi tema sebelum hydration untuk mencegah flash (default: light)
const themeInitScript = `
  (function() {
    try {
      var saved = localStorage.getItem('mm-jgu-theme');
      var theme = saved === 'dark' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', theme);
    } catch (e) {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-theme="light"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased min-h-screen bg-bg text-ink">
        <ThemeProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
