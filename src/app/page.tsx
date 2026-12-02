import { Preloader } from "@/components/sections/Preloader";
import { Navbar } from "@/components/layout/Navbar";
import { HeroPortal } from "@/components/sections/HeroPortal";
import { AboutSection } from "@/components/sections/AboutSection";
import { ShowcaseSection } from "@/components/sections/ShowcaseSection";
import { TrajectoryAndPlansSection } from "@/components/sections/TrajectoryAndPlansSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function HomePage() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <HeroPortal />
        <AboutSection />
        <ShowcaseSection />
        <TrajectoryAndPlansSection />
      </main>
      <FooterSection />
    </>
  );
}
