import { ProjectsSection } from '@widgets/projects-section';

export function ProjectsPage() {
  return (
    <main>
      <ProjectsSection
        bordered={false}
        kicker={{ en: 'Selected work', ru: 'Избранные работы' }}
      />
    </main>
  );
}
