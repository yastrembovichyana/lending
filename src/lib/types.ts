export type Cta = { label: string; href: string; disabled?: boolean };
export type Project = {
  emoji: string;
  type: 'Бот' | 'Канал' | 'WIP';
  status: 'ready' | 'wip';
  title: string;
  slug: string;
  description: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  tags?: string[];
  icon?: string; // lucide icon name optional
};

export type AnalyticsEvent = {
  action: string;
  category?: string;
  label?: string;
  value?: number;
};
