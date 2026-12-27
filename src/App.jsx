import React, { useState, useCallback } from "react";
import { useScrollState } from "./hooks/useScrollState";
import { useBodyScrollLock } from "./hooks/useBodyScrollLock";
import { ScrollProgressBar } from "./components/layout/ScrollProgressBar";
import { Navbar } from "./components/layout/Navbar";
import { MobileDrawer } from "./components/layout/MobileDrawer";
import { Footer } from "./components/layout/Footer";
import { BackToTop } from "./components/layout/BackToTop";
import { HeroSection } from "./components/sections/HeroSection";
import { AboutSection } from "./components/sections/AboutSection";
import { DeliverablesSection } from "./components/sections/DeliverablesSection";
import { SkillsSection } from "./components/sections/SkillsSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { ArchitectureSpotlight } from "./components/sections/ArchitectureSpotlight";
import { ResumeBanner } from "./components/sections/ResumeBanner";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { EducationSection } from "./components/sections/EducationSection";
import { CertificationsSection } from "./components/sections/CertificationsSection";
import { ContactSection } from "./components/sections/ContactSection";
import { ProjectModal } from "./components/modals/ProjectModal";
import { ResumeModal } from "./components/modals/ResumeModal";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrolled, scrollProgress } = useScrollState(40);

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);
  const openResume = useCallback(() => setIsResumeOpen(true), []);
  const closeResume = useCallback(() => setIsResumeOpen(false), []);
  const closeProject = useCallback(() => setSelectedProject(null), []);

  const isOverlayOpen = mobileMenuOpen || Boolean(selectedProject) || isResumeOpen;
  useBodyScrollLock(isOverlayOpen, closeMobileMenu);

  return (
    <div className="app-container">
      <ScrollProgressBar progress={scrollProgress} />

      <Navbar
        scrolled={scrolled}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onOpenResume={openResume}
      />

      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={closeMobileMenu}
        onOpenResume={openResume}
      />

      <main>
        <HeroSection onOpenResume={openResume} />
        <AboutSection />
        <DeliverablesSection />
        <SkillsSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ArchitectureSpotlight />
        <ResumeBanner onOpenResume={openResume} />
        <ExperienceSection />
        <EducationSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      <Footer />

      {selectedProject && (
        <ProjectModal
          key={selectedProject.id}
          project={selectedProject}
          onClose={closeProject}
        />
      )}

      {isResumeOpen && (
        <ResumeModal isOpen={isResumeOpen} onClose={closeResume} />
      )}

      <BackToTop visible={scrolled} />
    </div>
  );
}
