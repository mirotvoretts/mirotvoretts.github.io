import { useCallback, useState } from 'react';
import { MoreLink, Section } from '@shared/ui';
import { routes, sections } from '@shared/config';
import { useLocale, type Localized } from '@shared/lib';
import {
  credentials,
  CredentialCard,
  type Credential,
  type CredentialKind,
} from '@entities/credential';
import { CredentialLightbox } from '@features/view-credential';
import { Reveal } from '@features/reveal-on-scroll';
import styles from './PortfolioSection.module.css';

interface PortfolioSectionProps {
  preview?: boolean;
  bordered?: boolean;
  kicker?: Localized;
}

const groups: { kind: CredentialKind; title: Localized }[] = [
  { kind: 'olympiad', title: { en: 'Olympiads', ru: 'Олимпиады' } },
  { kind: 'award', title: { en: 'Awards and programmes', ru: 'Награды и программы' } },
  { kind: 'course', title: { en: 'Courses', ru: 'Курсы' } },
];

const previewIds = ['tbank-olymp-diploma', 'icpc-olymp', 'quantra-mm-certificate'];

export function PortfolioSection({
  preview = false,
  bordered = true,
  kicker,
}: PortfolioSectionProps) {
  const [active, setActive] = useState<Credential | null>(null);
  const { t } = useLocale();
  const closeLightbox = useCallback(() => setActive(null), []);

  const renderGrid = (items: Credential[]) => (
    <div className={styles.grid}>
      {items.map((credential, index) => (
        <Reveal key={credential.id} delay={(index % 3) * 80}>
          <CredentialCard credential={credential} onOpen={setActive} />
        </Reveal>
      ))}
    </div>
  );

  return (
    <Section
      id={sections.portfolio}
      kicker={kicker && t(kicker)}
      title={t({ en: 'Portfolio', ru: 'Портфолио' })}
      lead={t({
        en: 'My olympiad and hackathon diplomas and certificates from completed courses. Every diploma and certificate is clickable!',
        ru: 'Мои дипломы олимпиад и хакатонов и сертификаты пройденных курсов. Дипломы и сертификаты кликабельные!',
      })}
      bordered={bordered}
    >
      {preview ? (
        <>
          {renderGrid(credentials.filter((item) => previewIds.includes(item.id)))}
          <MoreLink to={routes.portfolio}>
            {t({ en: 'Full portfolio', ru: 'Всё портфолио' })}
          </MoreLink>
        </>
      ) : (
        groups.map((group) => (
          <div key={group.kind} className={styles.group}>
            <h3 className={styles.groupTitle}>{t(group.title)}</h3>
            {renderGrid(credentials.filter((item) => item.kind === group.kind))}
          </div>
        ))
      )}
      <CredentialLightbox credential={active} onClose={closeLightbox} />
    </Section>
  );
}
