import { Section } from '@shared/ui';
import { sections } from '@shared/config';
import { useLocale, type Localized } from '@shared/lib';
import { Reveal } from '@features/reveal-on-scroll';
import styles from './EducationSection.module.css';

interface EducationEntry {
  id: string;
  institution: Localized;
  href?: string;
  program: Localized;
  detail: Localized;
  location?: Localized;
  period: Localized;
}

const saintPetersburg: Localized = {
  en: 'Saint Petersburg, Russia',
  ru: 'Санкт-Петербург, Россия',
};

const education: EducationEntry[] = [
  {
    id: 'the-experts',
    institution: { en: 'The Experts', ru: 'The Experts' },
    href: 'https://theexperts.org/',
    program: { en: 'School of Quants', ru: 'School of Quants' },
    detail: {
      en: 'Studying quantitative finance to become a quant.',
      ru: 'Изучаю количественные финансы, чтобы стать квантом.',
    },
    period: { en: 'Oct 2026 - Present', ru: 'Октябрь 2026 - настоящее время' },
  },
  {
    id: 't-bank-academy',
    institution: { en: 'T-Bank Academy', ru: 'Академия Т-Банка' },
    href: 'https://education.tbank.ru/academy/t-academy/',
    program: {
      en: 'Industrial Software Development',
      ru: 'Промышленная разработка ПО',
    },
    detail: { en: 'Java and backend engineering.', ru: 'Java и backend-разработка.' },
    location: saintPetersburg,
    period: { en: 'Sep 2025 - Present', ru: 'Сентябрь 2025 - настоящее время' },
  },
  {
    id: 'hse',
    institution: { en: 'HSE University', ru: 'НИУ ВШЭ' },
    program: {
      en: 'Applied Mathematics and Computer Science',
      ru: 'Прикладная математика и информатика',
    },
    detail: { en: 'Bachelor’s programme.', ru: 'Бакалавриат.' },
    location: saintPetersburg,
    period: { en: 'Sep 2024 - Present', ru: 'Сентябрь 2024 - настоящее время' },
  },
];

export function EducationSection() {
  const { t } = useLocale();
  return (
    <Section
      id={sections.education}
      kicker={t({ en: 'Universities and courses', ru: 'ВУЗы и курсы' })}
      title={t({ en: 'Education', ru: 'Образование' })}
    >
      <ol className={styles.list}>
        {education.map((entry, index) => (
          <Reveal as="li" key={entry.id} delay={index * 80}>
            <div className={styles.row}>
              <span className={styles.period}>{t(entry.period)}</span>
              <div className={styles.main}>
                <h3 className={styles.institution}>
                  {entry.href ? (
                    <a
                      className={styles.link}
                      href={entry.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {t(entry.institution)}
                      <span className={styles.arrow} aria-hidden="true">
                        &#8599;
                      </span>
                    </a>
                  ) : (
                    t(entry.institution)
                  )}
                </h3>
                <p className={styles.program}>{t(entry.program)}</p>
                <p className={styles.detail}>{t(entry.detail)}</p>
              </div>
              <span className={styles.location}>
                {entry.location && t(entry.location)}
              </span>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
