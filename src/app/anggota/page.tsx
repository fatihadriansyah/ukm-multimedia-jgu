import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { MembersDirectoryClient } from "@/components/MembersDirectoryClient";
import { FooterSection } from "@/components/FooterSection";

export const metadata: Metadata = {
  title: "Seluruh Anggota — UKM Multimedia JGU | BARAMEDIA",
  description:
    "Daftar lengkap anggota UKM Multimedia JGU (Jakarta Global University) Kabinet BARAMEDIA dari BPH, Fotografi, Videografi, Media & Desain, dan Pers.",
};

export default function AnggotaPage() {
  return (
    <>
      <Navbar />
      <main>
        <MembersDirectoryClient />
      </main>
      <FooterSection />
    </>
  );
}
