import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Container } from '@shared/ui';
import { navItems, site } from '@shared/config';
import { useLocale } from '@shared/lib';
import { LocaleSwitch } from '@features/switch-locale';
import styles from './Header.module.css';

export function Header() {
  const [solid, setSolid] = useState(false);
  const { t } = useLocale();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={styles.header} data-solid={solid}>
      <Container>
        <div className={styles.bar}>
          <Link className={styles.brand} to="/">
            <span data-locale-fade>{t(site.name)}</span>
            <span className={styles.brandRole} data-locale-fade>
              {t(site.role)}
            </span>
          </Link>
          <nav className={styles.nav}>
            <span className={styles.anchors} data-locale-fade>
              {navItems.map((item) =>
                item.section ? (
                  <Link
                    key={item.href + (item.section ?? '')}
                    className={`${styles.link} ${styles.sectionLink}`}
                    to={item.href}
                    state={{ scrollTo: item.section, at: Date.now() }}
                  >
                    {t(item.label)}
                  </Link>
                ) : (
                  <NavLink
                    key={item.href}
                    className={({ isActive }) =>
                      [styles.link, isActive ? styles.active : ''].join(' ')
                    }
                    to={item.href}
                  >
                    {t(item.label)}
                  </NavLink>
                ),
              )}
            </span>
            <LocaleSwitch />
          </nav>
        </div>
      </Container>
    </header>
  );
}
