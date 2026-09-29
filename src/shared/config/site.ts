import type { Localized } from '@shared/lib';

export interface NavItem {
  label: Localized;
  href: string;
  section?: string;
}

export const site = {
  name: { en: 'Ilya Panov', ru: 'Илья Панов' } as Localized,
  initials: 'IP',
  role: { en: 'Trading Systems Engineer', ru: 'Инженер торговых систем' } as Localized,
  location: { en: 'Saint Petersburg', ru: 'Санкт-Петербург' } as Localized,
  portrait: '/portrait.jpg',
  intro: {
    en: 'I build trading systems in C++ and Rust and work in algorithmic trading, on projects at the intersection of mathematics, finance and low-latency systems. I am also into investing and competitive programming.',
    ru: 'Я создаю торговые системы на C++ и Rust и занимаюсь алгоритмической торговлей. Работаю в проектах на стыке математики, финансов и low-latency систем. Увлекаюсь инвестициями и спортивным программированием.',
  } as Localized,
  email: 'panoffilya@gmail.com',
  social: {
    github: 'https://github.com/mirotvoretts',
    linkedin: 'https://www.linkedin.com/in/illidvn',
    telegram: 'https://t.me/illidvn',
  },
} as const;

export const navItems: NavItem[] = [
  { label: { en: 'Projects', ru: 'Проекты' }, href: '/projects' },
  { label: { en: 'Portfolio', ru: 'Портфолио' }, href: '/portfolio' },
  { label: { en: 'Education', ru: 'Образование' }, href: '/', section: 'education' },
  { label: { en: 'Skills', ru: 'Навыки' }, href: '/', section: 'skills' },
  { label: { en: 'Contact', ru: 'Контакты' }, href: '/', section: 'contact' },
];
