import type { Localized } from '@shared/lib';

export type CredentialKind = 'olympiad' | 'award' | 'course';
export type CredentialOrientation = 'landscape' | 'portrait';

export interface Credential {
  id: string;
  kind: CredentialKind;
  title: Localized;
  distinction: Localized;
  issuer: Localized;
  year: string;
  caption: Localized;
  orientation: CredentialOrientation;
  image: string;
  full: string;
  pdf: string;
}

function asset(id: string) {
  return {
    image: `/portfolio/${id}.jpg`,
    full: `/portfolio/${id}-full.jpg`,
    pdf: `/portfolio/${id}.pdf`,
  };
}

export const credentials: Credential[] = [
  {
    id: 'tbank-olymp-diploma',
    kind: 'olympiad',
    title: {
      en: 'All-Russian Mathematical Dictation',
      ru: 'Всероссийский математический диктант',
    },
    distinction: { en: 'Winner, 25 of 25', ru: 'Победитель, 25 из 25' },
    issuer: { en: 'T-Education', ru: 'Т-Образование' },
    year: '2025',
    caption: {
      en: 'Winner’s diploma of the national mathematics dictation run by T-Education, the educational arm of T-Bank. A perfect score of 25 out of 25.',
      ru: 'Диплом победителя всероссийского математического диктанта от Т-Образования, образовательного направления Т-Банка. Максимальный результат: 25 баллов из 25.',
    },
    orientation: 'landscape',
    ...asset('tbank-olymp-diploma'),
  },
  {
    id: 'hse-olymp-diploma',
    kind: 'olympiad',
    title: { en: 'Vysshaya Liga Olympiad', ru: 'Олимпиада «Высшая лига»' },
    distinction: { en: 'Second-degree diploma', ru: 'Диплом II степени' },
    issuer: { en: 'HSE University', ru: 'НИУ ВШЭ' },
    year: '2025/26',
    caption: {
      en: 'Prize-winner diploma of HSE University’s olympiad for students and graduates, in Applied Mathematics and Computer Science, supported by Sber and T2.',
      ru: 'Диплом призёра олимпиады ВШЭ для студентов и выпускников по направлению «Прикладная математика и информатика» при поддержке Сбера и T2.',
    },
    orientation: 'landscape',
    ...asset('hse-olymp-diploma'),
  },
  {
    id: 'icpc-olymp',
    kind: 'olympiad',
    title: {
      en: 'ICPC Northwestern Russia Regional',
      ru: 'ICPC, Северо-Западный региональный этап',
    },
    distinction: { en: 'Honorable Mention', ru: 'Почётное упоминание' },
    issuer: { en: 'ICPC Foundation', ru: 'ICPC Foundation' },
    year: '2025',
    caption: {
      en: 'Certificate of achievement from the regional round of the International Collegiate Programming Contest, earned as team SPbZAVAL of HSE University Saint Petersburg.',
      ru: 'Сертификат регионального этапа международной студенческой олимпиады по программированию ICPC, полученный в составе команды SPbZAVAL из ВШЭ Санкт-Петербург.',
    },
    orientation: 'landscape',
    ...asset('icpc-olymp'),
  },
  {
    id: 'iprofi-olymp',
    kind: 'olympiad',
    title: { en: 'I am a Professional', ru: 'Я — профессионал' },
    distinction: { en: 'Finalist, Mathematics', ru: 'Участник финала, математика' },
    issuer: {
      en: 'All-Russian Student Olympiad',
      ru: 'Всероссийская олимпиада студентов',
    },
    year: '2025/26',
    caption: {
      en: 'Certificate of participation in the final stage of the ninth season of the national student olympiad “I am a Professional”, Bachelor track in Mathematics.',
      ru: 'Сертификат участника финала IX сезона всероссийской олимпиады студентов «Я — профессионал», категория «Бакалавриат», направление «Математика».',
    },
    orientation: 'portrait',
    ...asset('iprofi-olymp'),
  },
  {
    id: 'nto-physics',
    kind: 'olympiad',
    title: {
      en: 'National Technology Olympiad',
      ru: 'Национальная технологическая олимпиада',
    },
    distinction: { en: 'Finalist, Quantum Physics', ru: 'Финалист, квантовая физика' },
    issuer: { en: 'NTO Student Track', ru: 'Студтрек НТО' },
    year: '2026',
    caption: {
      en: 'Finalist diploma of the student track of the National Technology Olympiad, an interdisciplinary engineering competition, in the Quantum Physics profile.',
      ru: 'Диплом финалиста студенческого трека Национальной технологической олимпиады, междисциплинарного инженерного соревнования, по профилю «Квантовая физика».',
    },
    orientation: 'portrait',
    ...asset('nto-physics'),
  },
  {
    id: 'alfa-scholarship',
    kind: 'award',
    title: { en: 'Alfa-Future Scholarship', ru: 'Стипендия «Альфа-Будущее»' },
    distinction: { en: 'Winner', ru: 'Победитель' },
    issuer: { en: 'Alfa-Bank', ru: 'Альфа-Банк' },
    year: '2026',
    caption: {
      en: 'Certificate of a winner of the Alfa-Future scholarship programme run by Alfa-Bank for students.',
      ru: 'Сертификат победителя стипендиальной программы Альфа-Банка для студентов «Альфа-Будущее Стипендии».',
    },
    orientation: 'portrait',
    ...asset('alfa-scholarship'),
  },
  {
    id: 'tbank-invest-premarket',
    kind: 'award',
    title: { en: 'Invest. Premarket', ru: 'Инвест. Премаркет' },
    distinction: { en: 'Deep Dive participant', ru: 'Участник этапа Deep Dive' },
    issuer: { en: 'T-Bank', ru: 'Т-Банк' },
    year: '2026',
    caption: {
      en: 'Certificate of participation in the Deep Dive stage of T-Bank’s Invest. Premarket programme, earned as team To The Moon.',
      ru: 'Сертификат участника этапа Deep Dive программы Т-Банка «Инвест. Премаркет» в составе команды To The Moon.',
    },
    orientation: 'portrait',
    ...asset('tbank-invest-premarket'),
  },
  {
    id: 'quantra-mm-certificate',
    kind: 'course',
    title: {
      en: 'Market Microstructure: Order Book Basics',
      ru: 'Market Microstructure: Order Book Basics',
    },
    distinction: { en: 'Certificate of completion', ru: 'Сертификат о прохождении' },
    issuer: { en: 'Quantra by QuantInsti', ru: 'Quantra by QuantInsti' },
    year: '2026',
    caption: {
      en: 'Online course on how limit order books work: order types, matching, liquidity, spreads and the mechanics behind price formation.',
      ru: 'Онлайн-курс об устройстве биржевого стакана: типы ордеров, мэтчинг, ликвидность, спреды и механика формирования цены.',
    },
    orientation: 'landscape',
    ...asset('quantra-mm-certificate'),
  },
  {
    id: 'quantra-python-certificate',
    kind: 'course',
    title: { en: 'Python for Trading: Basic', ru: 'Python for Trading: Basic' },
    distinction: { en: 'Certificate of completion', ru: 'Сертификат о прохождении' },
    issuer: { en: 'Quantra by QuantInsti', ru: 'Quantra by QuantInsti' },
    year: '2026',
    caption: {
      en: 'Online course on using Python for market data analysis and building and testing simple trading strategies.',
      ru: 'Онлайн-курс по использованию Python для анализа рыночных данных, построения и тестирования простых торговых стратегий.',
    },
    orientation: 'landscape',
    ...asset('quantra-python-certificate'),
  },
  {
    id: 'mcp-certificate',
    kind: 'course',
    title: {
      en: 'Introduction to Model Context Protocol',
      ru: 'Introduction to Model Context Protocol',
    },
    distinction: { en: 'Certificate of completion', ru: 'Сертификат о прохождении' },
    issuer: { en: 'Anthropic', ru: 'Anthropic' },
    year: '2026',
    caption: {
      en: 'Anthropic course on the Model Context Protocol, the open standard for connecting AI assistants to tools and data sources.',
      ru: 'Курс Anthropic о Model Context Protocol, открытом стандарте подключения AI-ассистентов к инструментам и источникам данных.',
    },
    orientation: 'landscape',
    ...asset('mcp-certificate'),
  },
  {
    id: 'vtb-grants-certificate',
    kind: 'course',
    title: { en: 'VTB Named Grants', ru: 'Именные гранты ВТБ' },
    distinction: { en: 'Certificate of participation', ru: 'Сертификат участника' },
    issuer: { en: 'VTB', ru: 'ВТБ' },
    year: '2026',
    caption: {
      en: 'Online course of the VTB Named Grants programme: critical thinking, project and product management, AI agents and how AI is changing professions, and personal investing.',
      ru: 'Образовательный онлайн-курс программы «Именные гранты ВТБ»: критическое мышление, управление проектами и продуктом, ИИ-агенты и влияние ИИ на профессии, личные инвестиции.',
    },
    orientation: 'portrait',
    ...asset('vtb-grants-certificate'),
  },
];
