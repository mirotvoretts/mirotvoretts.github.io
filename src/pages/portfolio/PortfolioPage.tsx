import { PortfolioSection } from '@widgets/portfolio-section';

export function PortfolioPage() {
  return (
    <main>
      <PortfolioSection
        bordered={false}
        kicker={{ en: 'My achievements', ru: 'Мои достижения' }}
      />
    </main>
  );
}
