import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PortfolioCatalogClient } from "@/components/PortfolioCatalogClient";
import { FooterSection } from "@/components/FooterSection";

export const metadata: Metadata = {
  title: "Portofolio Anggota — UKM Multimedia JGU | BARAMEDIA",
  description:
    "Kumpulan karya lintas departemen anggota UKM Multimedia JGU dari fotografi, videografi, desain, hingga pers.",
};

export default function PortofolioPage() {
  return (
    <>
      <Navbar />
      <main>
        <PortfolioCatalogClient />
      </main>
      <FooterSection />
    </>
  );
}
