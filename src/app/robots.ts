import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://whereismain.ru/sitemap.xml',
    host: 'https://whereismain.ru',
  };
}
