import { useRef } from "react";
import AboutEducationSection from "../components/AboutEducationSection";
import ActivitiesSection from "../components/ActivitiesSection";
import CertificatesSection from "../components/CertificatesSection";
import ContactSection from "../components/ContactSection";
import HeroSection from "../components/HeroSection";
import MinecraftClimbingRoute from "../components/MinecraftClimbingRoute";
import MinecraftNatureRain from "../components/MinecraftNatureRain";
import Navbar from "../components/Navbar";
import ProjectsSection from "../components/ProjectsSection";
import SkillsSection from "../components/SkillsSection";

type Props = {
  onNavigate?: (path: string) => void;
};

export default function PortfolioPage({ onNavigate }: Props) {
  const mainRef = useRef<HTMLElement>(null);

  return (
    <div className="mc-app">
      <MinecraftNatureRain />
      <Navbar onNavigate={onNavigate} />
      <main ref={mainRef} className="mc-main">
        <HeroSection />
        <AboutEducationSection />
        <SkillsSection />
        <ActivitiesSection />
        <ProjectsSection />
        <CertificatesSection />
        <ContactSection />
        <MinecraftClimbingRoute containerRef={mainRef} />
      </main>
    </div>
  );
}
