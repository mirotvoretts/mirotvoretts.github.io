import { useEffect } from 'react';
import { ScrollTrigger } from '@shared/lib';
import { HeroSection } from '@widgets/hero-section';
import { ProjectsSection } from '@widgets/projects-section';
import { PortfolioSection } from '@widgets/portfolio-section';
import { EducationSection } from '@widgets/education-section';
import { SkillsSection } from '@widgets/skills-section';
import { ContactSection } from '@widgets/contact-section';

export function HomePage() {
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <main>
      <HeroSection />
      <ProjectsSection kicker={{ en: 'Selected work', ru: 'Избранные работы' }} />
      <PortfolioSection
        preview
        kicker={{ en: 'My achievements', ru: 'Мои достижения' }}
      />
      <EducationSection />
      <SkillsSection />
      <ContactSection />
    </main>
  );
}
