import { useEffect } from 'react';
import { site } from '@shared/config';
import { useLocale } from '@shared/lib';

export function DocumentTitle() {
  const { t } = useLocale();

  useEffect(() => {
    document.title = `${t(site.name)} - ${t(site.role)}`;
  }, [t]);

  return null;
}
