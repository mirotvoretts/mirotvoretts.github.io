import { site } from '@shared/config';
import type { Localized } from '@shared/lib';

export type SocialNetwork = 'github' | 'linkedin' | 'telegram' | 'email';

export interface SocialLink {
  network: SocialNetwork;
  label: Localized;
  handle: string;
  href: string;
}

function handleFromUrl(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export const socialLinks: SocialLink[] = [
  {
    network: 'github',
    label: { en: 'GitHub', ru: 'GitHub' },
    handle: handleFromUrl(site.social.github),
    href: site.social.github,
  },
  {
    network: 'linkedin',
    label: { en: 'LinkedIn', ru: 'LinkedIn' },
    handle: handleFromUrl(site.social.linkedin),
    href: site.social.linkedin,
  },
  {
    network: 'telegram',
    label: { en: 'Telegram', ru: 'Telegram' },
    handle: handleFromUrl(site.social.telegram),
    href: site.social.telegram,
  },
  {
    network: 'email',
    label: { en: 'Email', ru: 'Почта' },
    handle: site.email,
    href: `mailto:${site.email}`,
  },
];
