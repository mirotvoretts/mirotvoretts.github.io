import { useLocale } from '@shared/lib';
import type { SocialLink } from './model';
import styles from './SocialLink.module.css';

interface SocialLinkRowProps {
  link: SocialLink;
}

export function SocialLinkRow({ link }: SocialLinkRowProps) {
  const { t } = useLocale();
  const external = link.href.startsWith('http');
  return (
    <a
      className={styles.row}
      href={link.href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      <span className={styles.label}>{t(link.label)}</span>
      <span className={styles.handle}>
        {link.handle}
        <span className={styles.arrow} aria-hidden="true">
          &#8599;
        </span>
      </span>
    </a>
  );
}
