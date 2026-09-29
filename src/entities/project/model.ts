import type { Localized } from '@shared/lib';

export interface ProjectLink {
  label: Localized;
  href: string;
}

export interface Project {
  title: string;
  role: Localized;
  company?: ProjectLink;
  period?: Localized;
  summary: Localized;
  description: Localized;
  highlights: Localized<string[]>;
  technologies: string[];
  link: ProjectLink;
}

export const projects: Project[] = [
  {
    title: 'Tickchaos',
    role: { en: 'Personal project', ru: 'Личный проект' },
    period: { en: 'Jul 2026 - Present', ru: 'Июль 2026 - настоящее время' },
    summary: {
      en: 'A protocol-aware UDP chaos proxy for market data feeds.',
      ru: 'Protocol-aware UDP-прокси для тестирования устойчивости сетевых сервисов к деградации сети.',
    },
    description: {
      en: 'Point a feed handler at the proxy instead of the exchange: the code stays the same, the packets do not. Tickchaos tests how NASDAQ ITCH / MoldUDP64 consumers survive real network degradation over real UDP sockets.',
      ru: 'Потери пакетов, jitter, reorder: feed handler подключается к прокси вместо биржи, его код не меняется, меняются только пакеты. Работает с NASDAQ ITCH / MoldUDP64 на реальных UDP-сокетах.',
    },
    highlights: {
      en: [
        'Deterministic fault-injection engine for loss, duplication, reordering, jitter and rate limiting, driven by a seeded PRNG so every run reproduces bit-for-bit from its seed.',
        'Zero-copy hot path with no allocations, logging or locks: atomic metrics, pooled buffers and bytes keep p99 overhead under 50 µs, verified with Criterion benchmarks.',
        'Protocol-aware injection drops specific MoldUDP64 sequence numbers to exercise gap-recovery logic without touching the client.',
        'No unsafe code, TOML scenarios and an optional HTTP control plane for live reloads and metrics.',
      ],
      ru: [
        'Разработал детерминированный движок инъекции сбоев на seeded PRNG (потери, дублирование, reorder, jitter, rate limiting): любой прогон воспроизводим бит-в-бит по seed.',
        'Спроектировал zero-copy hot path без аллокаций и локов, с бюджетом overhead < 50 мкс p99 под контролем Criterion-бенчей.',
        'Реализовал protocol-aware инъекцию сбоев: дроп конкретных sequence numbers MoldUDP64 для проверки gap recovery клиента без изменения его кода.',
        'Без unsafe-кода, сценарии в TOML и опциональный HTTP control plane для горячей перезагрузки и метрик.',
      ],
    },
    technologies: ['Rust', 'Tokio', 'UDP', 'proptest', 'Criterion', 'GitHub Actions'],
    link: {
      label: { en: 'Repository', ru: 'Репозиторий' },
      href: 'https://github.com/mirotvoretts/tickchaos',
    },
  },
  {
    title: 'Gettbot',
    role: { en: 'Trading Systems Engineer', ru: 'Инженер торговых систем' },
    company: { label: { en: 'UBC.ONE', ru: 'UBC.ONE' }, href: 'http://ubc.one/' },
    summary: {
      en: 'An automated trading platform for crypto spot markets.',
      ru: 'Платформа автоматической торговли на спотовых крипторынках.',
    },
    description: {
      en: 'Gettbot, a product of UBC.ONE, runs around-the-clock trading bots on Binance and OKX, each dedicated to a single pair. I am one of the engineers on the team, moving the legacy trading terminal onto a new architecture and owning much of its trading mathematics.',
      ru: 'Gettbot, продукт UBC.ONE, запускает круглосуточных торговых ботов на Binance и OKX, каждый из которых торгует одной парой. Я один из инженеров команды: переношу legacy-терминал на новую архитектуру и отвечаю за значительную часть торговой математики.',
    },
    highlights: {
      en: [
        'Rewriting the legacy terminal into a modular ASP.NET Core application with request handlers on MediatR and persistence through EF Core and PostgreSQL.',
        'Designing the mathematics behind strategies: position sizing, averaging rules and exit conditions.',
        'Fixed a critical flaw where a bot kept buying an asset without limit as its price fell, by introducing stop-loss protection into the strategy.',
        'Tracking down and correcting defects in order handling and strategy state inherited from the legacy code.',
      ],
      ru: [
        'Переписываю legacy-терминал в модульное приложение на ASP.NET Core с обработчиками на MediatR и хранением данных через EF Core и PostgreSQL.',
        'Разрабатываю математику стратегий: размер позиций, правила усреднения и условия выхода.',
        'Исправил критическую ошибку, из-за которой бот бесконтрольно докупал актив при падении цены, добавив в стратегию защиту stop-loss.',
        'Нахожу и исправляю ошибки в обработке ордеров и состоянии стратегий, унаследованные от legacy-кода.',
      ],
    },
    technologies: [
      'C# 14',
      '.NET 10',
      'ASP.NET Core MVC',
      'MediatR',
      'EF Core',
      'PostgreSQL',
      'Docker',
    ],
    link: { label: { en: 'Website', ru: 'Сайт' }, href: 'https://gettbot.io/' },
  },
];
