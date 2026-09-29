import { useLocale } from '@shared/lib';
import type { Credential } from './model';
import styles from './CredentialCard.module.css';

interface CredentialCardProps {
  credential: Credential;
  onOpen: (credential: Credential) => void;
}

export function CredentialCard({ credential, onOpen }: CredentialCardProps) {
  const { t } = useLocale();
  return (
    <figure className={styles.card}>
      <button
        type="button"
        className={styles.mat}
        onClick={() => onOpen(credential)}
        aria-label={t({
          en: `View ${credential.title.en} in full size`,
          ru: `Открыть «${credential.title.ru}» в полном размере`,
        })}
      >
        <img
          className={styles.image}
          data-orientation={credential.orientation}
          src={credential.image}
          alt={`${t(credential.title)}, ${t(credential.distinction)}`}
          loading="lazy"
          decoding="async"
        />
      </button>
      <figcaption className={styles.label}>
        <div className={styles.head}>
          <h3 className={styles.title}>{t(credential.title)}</h3>
          <span className={styles.year}>{credential.year}</span>
        </div>
        <span className={styles.distinction}>
          {t(credential.distinction)} · {t(credential.issuer)}
        </span>
        <p className={styles.caption}>{t(credential.caption)}</p>
      </figcaption>
    </figure>
  );
}
