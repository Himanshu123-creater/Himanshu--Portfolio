import { useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/sections/AboutSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { ContactSection } from './components/sections/ContactSection';
import { HeroSection } from './components/sections/HeroSection';
import { JourneySection } from './components/sections/JourneySection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { useLenisScroll } from './hooks/useLenisScroll';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';

export function App() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollToTarget } = useLenisScroll(prefersReducedMotion);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    const timer = window.setTimeout(() => {
      scrollToTarget(hash);
    }, 150);

    return () => window.clearTimeout(timer);
  }, [scrollToTarget]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#08090D] text-[#F4F4F6]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#DC143C] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none"
      >
        Skip to main content
      </a>

      <Navbar
        onNavigate={scrollToTarget}
        prefersReducedMotion={prefersReducedMotion}
      />

      <main id="main-content">
        <HeroSection
          onNavigate={scrollToTarget}
          prefersReducedMotion={prefersReducedMotion}
        />
        <AboutSection prefersReducedMotion={prefersReducedMotion} />
        <SkillsSection prefersReducedMotion={prefersReducedMotion} />
        <ProjectsSection prefersReducedMotion={prefersReducedMotion} />
        <JourneySection prefersReducedMotion={prefersReducedMotion} />
        <AchievementsSection prefersReducedMotion={prefersReducedMotion} />
      </main>

      <ContactSection prefersReducedMotion={prefersReducedMotion} />
    </div>
  );
}

export default App;
