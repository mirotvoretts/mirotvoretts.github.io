import { Section } from '@shared/ui';
import { sections } from '@shared/config';
import { useLocale, type Localized } from '@shared/lib';
import { Reveal } from '@features/reveal-on-scroll';
import styles from './SkillsSection.module.css';

interface SkillGroup {
  id: string;
  label: Localized;
  items: Localized<string[]>;
}

function same(items: string[]): Localized<string[]> {
  return { en: items, ru: items };
}

const skills: SkillGroup[] = [
  {
    id: 'languages',
    label: { en: 'Programming languages', ru: 'Языки программирования' },
    items: same(['Rust', 'C++', 'Java', 'Python']),
  },
  {
    id: 'frameworks',
    label: { en: 'Frameworks & libraries', ru: 'Фреймворки и библиотеки' },
    items: same(['Tokio', 'gRPC', 'Boost', 'Protobuf', 'Redis']),
  },
  {
    id: 'databases',
    label: { en: 'Databases', ru: 'Базы данных' },
    items: same(['PostgreSQL']),
  },
  {
    id: 'tools',
    label: { en: 'Developer tools', ru: 'Инструменты разработки' },
    items: {
      en: ['CMake', 'Maven', 'Git', 'Docker', 'Claude Code', 'MCP', 'Linux terminal'],
      ru: ['CMake', 'Maven', 'Git', 'Docker', 'Claude Code', 'MCP', 'терминал Linux'],
    },
  },
  {
    id: 'dealing',
    label: { en: 'Dealing tools', ru: 'Торговые терминалы' },
    items: same(['cTrader', 'MetaTrader 5']),
  },
  {
    id: 'spoken',
    label: { en: 'Languages', ru: 'Языки' },
    items: {
      en: ['Russian (native)', 'English (B2)'],
      ru: ['русский (родной)', 'английский (B2)'],
    },
  },
];

export function SkillsSection() {
  const { t } = useLocale();
  return (
    <Section
      id={sections.skills}
      kicker={t({ en: 'What I work with', ru: 'С чем я работаю' })}
      title={t({ en: 'Technical skills', ru: 'Технические навыки' })}
    >
      <dl className={styles.list}>
        {skills.map((group, index) => (
          <Reveal key={group.id} className={styles.row} delay={index * 60}>
            <dt className={styles.label}>{t(group.label)}</dt>
            <dd className={styles.items}>{t(group.items).join(' · ')}</dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
