import type { CSSProperties } from 'react';
import { locales, useLocale } from '@shared/lib';
import styles from './LocaleSwitch.module.css';

const labels = {
  en: { short: 'En', full: 'English' },
  ru: { short: 'Ru', full: 'Русский' },
} as const;

export function LocaleSwitch() {
  const { locale, switchLocale, t } = useLocale();
  const activeIndex = locales.indexOf(locale);
  const style = { '--active-index': activeIndex } as CSSProperties;

  return (
    <div
      className={styles.switch}
      style={style}
      role="group"
      aria-label={t({ en: 'Language', ru: 'Язык' })}
    >
      <span className={styles.thumb} aria-hidden="true" />
      {locales.map((option) => (
        <button
          key={option}
          type="button"
          className={styles.option}
          aria-pressed={option === locale}
          aria-label={labels[option].full}
          lang={option}
          onClick={() => switchLocale(option)}
        >
          {labels[option].short}
        </button>
      ))}
    </div>
  );
}
