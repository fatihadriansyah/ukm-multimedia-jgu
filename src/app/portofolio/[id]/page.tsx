import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { MemberPortfolioClient } from "@/components/MemberPortfolioClient";
import { FooterSection } from "@/components/FooterSection";
import {
  getMemberPortfolio,
  getMembersWithPortfolio,
} from "@/data/portfolioData";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getMembersWithPortfolio().map((entry) => ({
    id: entry.member.id,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const portfolio = getMemberPortfolio(id);
  if (!portfolio) {
    return {
      title: "Portofolio Tidak Ditemukan — UKM Multimedia JGU",
    };
  }

  return {
    title: `Portofolio ${portfolio.member.nickname} — UKM Multimedia JGU`,
    description: `Karya ${portfolio.categories.join(", ")} oleh ${portfolio.member.nickname} (${portfolio.member.major}).`,
  };
}

export default async function MemberPortfolioPage({ params }: PageProps) {
  const { id } = await params;
  const portfolio = getMemberPortfolio(id);

  if (!portfolio) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main>
        <MemberPortfolioClient portfolio={portfolio} />
      </main>
      <FooterSection />
    </>
  );
}
