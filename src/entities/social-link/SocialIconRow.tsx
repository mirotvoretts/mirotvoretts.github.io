import { useLocale } from '@shared/lib';
import { socialLinks } from './model';
import { SocialIcon } from './SocialIcon';
import styles from './SocialIconRow.module.css';

export function SocialIconRow() {
  const { t } = useLocale();
  return (
    <ul className={styles.row}>
      {socialLinks.map((link) => {
        const external = link.href.startsWith('http');
        return (
          <li key={link.network}>
            <a
              className={styles.link}
              href={link.href}
              aria-label={t(link.label)}
              title={t(link.label)}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              <SocialIcon network={link.network} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
