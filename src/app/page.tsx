import { Preloader } from "@/components/sections/Preloader";
import { FullscreenMenu } from "@/components/layout/FullscreenMenu";
import { HeroPortal } from "@/components/sections/HeroPortal";
import { AboutSection } from "@/components/sections/AboutSection";
import { FocusSection } from "@/components/sections/FocusSection";
import { VideosSection } from "@/components/sections/VideosSection";
import { FormationAndServicesSection } from "@/components/sections/FormationAndServicesSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { PlansSection } from "@/components/sections/PlansSection";
import { ConditionsSection } from "@/components/sections/ConditionsSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function HomePage() {
  return (
    <>
      <Preloader />
      <FullscreenMenu />
      <main className="relative w-full overflow-x-clip">
        {/* 1. Banda Clara: Hero Portal */}
        <HeroPortal />
        {/* 2. Banda Oscura: Sobre Mí */}
        <AboutSection />
        {/* 3. Banda Clara: Enfoque y Especialidades */}
        <FocusSection />
        {/* 4. Banda Oscura: Videos Realizados */}
        <VideosSection />
        {/* 5. Banda Clara: Mi Formación */}
        <FormationAndServicesSection />
        {/* 6. Banda Oscura: Soluciones Integrales y Creación Web */}
        <SolutionsSection />
        {/* 7. Banda Clara: Planes de Servicio */}
        <PlansSection />
        {/* 8. Banda Oscura: Condiciones del Servicio */}
        <ConditionsSection />
      </main>
      {/* 9. Banda Oscura: Footer de Cierre */}
      <FooterSection />
    </>
  );
}
