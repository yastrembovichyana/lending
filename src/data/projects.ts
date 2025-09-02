import { Project } from '@/lib/types';

export const projects: Project[] = [
  {
    emoji: '🎭',
    type: 'Бот',
    status: 'ready',
    title: 'SilentAskAnon',
    slug: 'silent-ask-anon',
    description:
      'Анонимные вопросы без лишнего шума. Идеально для честной обратной связи.',
    primaryCta: { label: 'Открыть @SilentAskAnon_bot', href: 'https://t.me/SilentAskAnon_bot?start=from_landing' },
    secondaryCta: { label: 'Примеры в канале', href: 'https://t.me/Where_is_main' },
    tags: ['telegram', 'anon'],
  },
  {
    emoji: '🤖',
    type: 'Бот',
    status: 'ready',
    title: 'Life Balance Bot',
    slug: 'life-balance-bot',
    description:
      'Психо-карточки: поддержка, вопросы к себе и маленькие шаги к балансу.',
    primaryCta: { label: 'Открыть @Balance_LifeBot', href: 'https://t.me/Balance_LifeBot?start=from_landing' },
    secondaryCta: { label: 'Примеры в канале', href: 'https://t.me/Where_is_main' },
    tags: ['telegram', 'mental'],
  },
  {
    emoji: '😂',
    type: 'Бот',
    status: 'ready',
    title: 'Taissiyacurverbot',
    slug: 'taissiyacurverbot',
    description:
      'Рандомный юмор для чатов. Нажал — посмеялся. Без гарантий приличия.',
    primaryCta: { label: 'Открыть @taissiya_curver_bot', href: 'https://t.me/taissiya_curver_bot?start=from_landing' },
    secondaryCta: { label: 'Примеры в канале', href: 'https://t.me/Where_is_main' },
    tags: ['telegram', 'fun'],
  },
  {
    emoji: '📷',
    type: 'WIP',
    status: 'wip',
    title: 'Shutter Counter Bot',
    slug: 'shutter-counter-bot',
    description:
      'Считает срабатывания затвора камеры. Сейчас на доработке — следи за новостями в канале.',
    primaryCta: { label: 'Скоро', href: '#', disabled: true },
    secondaryCta: { label: 'Примеры в канале', href: 'https://t.me/Where_is_main' },
    tags: ['photo', 'utils'],
  },
  {
    emoji: '📡',
    type: 'Канал',
    status: 'ready',
    title: '@Where_is_main',
    slug: 'main-channel',
    description:
      'Главный канал: анонсы, разборы, закулисье и планы по захвату мира нейросетями.',
    primaryCta: { label: 'Открыть @Where_is_main', href: 'https://t.me/Where_is_main' },
    icon: 'Megaphone',
    tags: ['telegram', 'news'],
  },
];
