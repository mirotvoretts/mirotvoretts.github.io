import { Button, Container } from '@shared/ui';
import { routes, sections, site } from '@shared/config';
import { useLocale } from '@shared/lib';
import { SocialIconRow } from '@entities/social-link';
import styles from './HeroSection.module.css';

export function HeroSection() {
  const { t } = useLocale();
  return (
    <section className={styles.hero} id={sections.hero}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.content} data-hero>
            <h1 className={styles.name}>{t(site.name)}</h1>
            <p className={styles.intro}>{t(site.intro)}</p>
            <SocialIconRow />
            <div className={styles.actions}>
              <Button to={routes.projects}>{t({ en: 'Projects', ru: 'Проекты' })}</Button>
              <Button to={routes.portfolio} variant="secondary">
                {t({ en: 'Portfolio', ru: 'Портфолио' })}
              </Button>
            </div>
          </div>
          <div className={styles.portraitFrame}>
            {site.portrait ? (
              <img
                className={styles.portraitImage}
                src={site.portrait}
                alt={t({
                  en: `Portrait of ${site.name.en}`,
                  ru: `Портрет: ${site.name.ru}`,
                })}
              />
            ) : (
              <div className={styles.portraitPlaceholder}>
                <span className={styles.portraitCaption}>
                  {t({ en: 'Portrait', ru: 'Портрет' })}
                </span>
                <span className={styles.portraitInitials}>{site.initials}</span>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
