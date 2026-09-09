import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://miradorsurpark.com';
  const locales = ['es', 'en', 'zh'];
  const routes = ['', '/privacy-policy', '/terms-of-service', '/cookie-settings'];

  const sitemap: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of routes) {
      const alternates = {} as Record<string, string>;
      for (const other of locales) {
        alternates[other] = `${baseUrl}/${other}${route}`;
      }
      alternates['x-default'] = `${baseUrl}/es${route}`;
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date('2026-09-09'),
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.5,
        alternates: { languages: alternates },
      });
    }
  }

  return sitemap;
}
