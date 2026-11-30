import React, { useCallback, useEffect, useState } from 'react';
import NavBar from '@/components/NavBar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import SkillsSection from '@/components/SkillsSection';
import AchievementSection from '@/components/AchievementSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import CommandPalette from '@/components/CommandPalette';
import ResumeModal from '@/components/ResumeModal';
import { useTheme } from '@/hooks/use-theme';
import { useToast } from '@/hooks/use-toast';
import { NAV_ITEMS, PROFILE } from '@/data/portfolioData';

const HEADER_OFFSET_PX = 72;
const SECTION_OBSERVER_ROOT_MARGIN = '-35% 0px -55% 0px';

const Home: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();

  const navigateToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - HEADER_OFFSET_PX,
        behavior: 'smooth',
      });
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      toast({
        title: 'Email copied to clipboard',
        description: PROFILE.email,
      });
    } catch {
      toast({
        title: 'Email',
        description: PROFILE.email,
      });
    }
  }, [toast]);

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      { rootMargin: SECTION_OBSERVER_ROOT_MARGIN },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBar
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenResume={() => setResumeModalOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <HeroSection
          onNavigate={navigateToSection}
          onOpenResume={() => setResumeModalOpen(true)}
          onCopyEmail={handleCopyEmail}
        />
        <AboutSection onOpenResume={() => setResumeModalOpen(true)} />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <AchievementSection />
        <ContactSection />
      </main>

      <Footer
        onNavigate={navigateToSection}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
      />

      <CommandPalette
        open={commandPaletteOpen}
        onOpenChange={setCommandPaletteOpen}
        onNavigate={navigateToSection}
        onOpenResume={() => setResumeModalOpen(true)}
        onCopyEmail={handleCopyEmail}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <ResumeModal open={resumeModalOpen} onOpenChange={setResumeModalOpen} />
    </div>
  );
};

export default Home;
