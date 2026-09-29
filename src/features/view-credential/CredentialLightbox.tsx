import { useEffect, useRef, type MouseEvent } from 'react';
import { useLocale } from '@shared/lib';
import type { Credential } from '@entities/credential';
import styles from './CredentialLightbox.module.css';

interface CredentialLightboxProps {
  credential: Credential | null;
  onClose: () => void;
}

interface ScrollLock {
  stop: () => void;
  start: () => void;
}

type LenisWindow = Window & { __lenis?: ScrollLock };

export function CredentialLightbox({ credential, onClose }: CredentialLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { t } = useLocale();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !credential) return;
    const lenis = (window as LenisWindow).__lenis;
    if (!dialog.open) dialog.showModal();
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    dialog.addEventListener('close', onClose);
    return () => {
      dialog.removeEventListener('close', onClose);
      if (dialog.open) dialog.close();
      lenis?.start();
      document.documentElement.style.overflow = '';
    };
  }, [credential, onClose]);

  const onBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      onClick={onBackdrop}
      aria-labelledby="credential-title"
      data-lenis-prevent
    >
      {credential && (
        <div className={styles.frame}>
          <div className={styles.stage}>
            <img
              className={styles.image}
              src={credential.full}
              alt={`${t(credential.title)}, ${t(credential.distinction)}`}
            />
          </div>
          <div className={styles.aside}>
            <span className={styles.distinction}>{t(credential.distinction)}</span>
            <h2 className={styles.title} id="credential-title">
              {t(credential.title)}
            </h2>
            <span className={styles.meta}>
              {t(credential.issuer)} · {credential.year}
            </span>
            <p className={styles.caption}>{t(credential.caption)}</p>
            <div className={styles.actions}>
              <a
                className={styles.link}
                href={credential.pdf}
                target="_blank"
                rel="noreferrer"
              >
                {t({ en: 'Open original PDF', ru: 'Открыть оригинал PDF' })}{' '}
                <span aria-hidden="true">&rarr;</span>
              </a>
              <button type="button" className={styles.close} onClick={onClose}>
                {t({ en: 'Close', ru: 'Закрыть' })}
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
