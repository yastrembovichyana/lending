/* Simple GA4 helpers */
export function trackEvent(action: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  const g = (window as any).gtag as undefined | ((...args: unknown[]) => void);
  if (!g) return;
  g('event', action, params || {});
}

export function trackClick(category: string, label: string) {
  trackEvent('select_content', { content_type: category, item_id: label });
}

export function trackTag(tag: string) {
  trackEvent('select_content', { content_type: 'tag', item_id: tag });
}


