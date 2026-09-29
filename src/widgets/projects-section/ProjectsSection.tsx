import { Section } from '@shared/ui';
import { sections } from '@shared/config';
import { useLocale, type Localized } from '@shared/lib';
import { projects, ProjectCard } from '@entities/project';
import { Reveal } from '@features/reveal-on-scroll';
import styles from './ProjectsSection.module.css';

interface ProjectsSectionProps {
  bordered?: boolean;
  kicker?: Localized;
}

export function ProjectsSection({ bordered = true, kicker }: ProjectsSectionProps) {
  const { t } = useLocale();
  return (
    <Section
      id={sections.projects}
      kicker={kicker && t(kicker)}
      title={t({ en: 'Projects', ru: 'Проекты' })}
      lead={t({
        en: 'Trading systems I work on: a project of my own and a product I build with a team.',
        ru: 'Торговые системы, над которыми я работаю: мой собственный проект и продукт, который я развиваю в команде.',
      })}
      bordered={bordered}
    >
      <div className={styles.list}>
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 80}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
