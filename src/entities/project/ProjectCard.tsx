import { Button, Tag } from '@shared/ui';
import { useLocale } from '@shared/lib';
import type { Project } from './model';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useLocale();
  return (
    <article className={styles.row}>
      <div className={styles.meta}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.summary}>{t(project.summary)}</p>
        <dl className={styles.facts}>
          <div className={styles.fact}>
            <dt>{t({ en: 'Role', ru: 'Роль' })}</dt>
            <dd>{t(project.role)}</dd>
          </div>
          {project.company && (
            <div className={styles.fact}>
              <dt>{t({ en: 'Company', ru: 'Компания' })}</dt>
              <dd>
                <a
                  className={styles.factLink}
                  href={project.company.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t(project.company.label)}
                </a>
              </dd>
            </div>
          )}
          {project.period && (
            <div className={styles.fact}>
              <dt>{t({ en: 'Period', ru: 'Период' })}</dt>
              <dd>{t(project.period)}</dd>
            </div>
          )}
        </dl>
      </div>
      <div className={styles.body}>
        <p className={styles.description}>{t(project.description)}</p>
        <ul className={styles.highlights}>
          {t(project.highlights).map((highlight) => (
            <li key={highlight} className={styles.highlight}>
              {highlight}
            </li>
          ))}
        </ul>
        <div className={styles.tech}>
          {project.technologies.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
        <div className={styles.foot}>
          <Button
            href={project.link.href}
            variant="ghost"
            withArrow
            target="_blank"
            rel="noreferrer"
          >
            {t(project.link.label)}
          </Button>
        </div>
      </div>
    </article>
  );
}
