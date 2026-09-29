import { Container } from '@shared/ui';
import { sections } from '@shared/config';
import { useLocale } from '@shared/lib';
import { socialLinks, SocialLinkRow } from '@entities/social-link';
import { CopyEmail } from '@features/copy-email';
import { Reveal } from '@features/reveal-on-scroll';
import styles from './ContactSection.module.css';

export function ContactSection() {
  const { t } = useLocale();
  return (
    <section className={styles.section} id={sections.contact}>
      <Container>
        <div className={styles.grid}>
          <Reveal className={styles.statement}>
            <h2 className={styles.title}>{t({ en: 'Contact', ru: 'Контакты' })}</h2>
            <p className={styles.note}>
              {t({
                en: 'I am open to new acquaintances and offers. Write to me and I will send my up-to-date CV.',
                ru: 'Я открыт к новым знакомствам и предложениям. Напишите мне, и я пришлю своё актуальное резюме.',
              })}
            </p>
            <div className={styles.copy}>
              <CopyEmail />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className={styles.links}>
              {socialLinks.map((link) => (
                <SocialLinkRow key={link.network} link={link} />
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
