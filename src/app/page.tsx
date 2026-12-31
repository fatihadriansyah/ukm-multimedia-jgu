import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { VisionMissionSection } from "@/components/VisionMissionSection";
import { LogoPhilosophySection } from "@/components/LogoPhilosophySection";
import { DepartmentsSection } from "@/components/DepartmentsSection";
import { LeadershipSection } from "@/components/LeadershipSection";
import { MembersPreviewStrip } from "@/components/MembersPreviewStrip";
import { ActivitiesSection } from "@/components/ActivitiesSection";
import { JoinCtaSection } from "@/components/JoinCtaSection";
import { FooterSection } from "@/components/FooterSection";

export default function HomePage() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <HeroSection />
        <VisionMissionSection />
        <LogoPhilosophySection />
        <DepartmentsSection />
        <LeadershipSection />
        <MembersPreviewStrip />
        <ActivitiesSection />
        <JoinCtaSection />
      </main>
      <FooterSection />
    </>
  );
}
