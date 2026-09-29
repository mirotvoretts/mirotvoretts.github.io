import { Container } from '@shared/ui';
import { site } from '@shared/config';
import { useLocale } from '@shared/lib';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();
  const { t } = useLocale();
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.row}>
          <span className={styles.name}>{t(site.name)}</span>
          <span className={styles.meta}>
            {t(site.location)} &middot; {year}
          </span>
        </div>
      </Container>
    </footer>
  );
}
