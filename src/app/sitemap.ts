import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

function localizedRoute(locale: string, route: string): string {
  if (route === '/recorrido-kilometros') {
    return locale === 'es' ? '/recorrido-kilometros' : '/route-kilometers';
  }
  return route;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.miradorsurpark.com';
  const locales = ['es', 'en', 'zh'];
  const routes = ['', '/recorrido-kilometros', '/privacy-policy', '/terms-of-service', '/cookie-settings'];

  const sitemap: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of routes) {
      const selfPath = localizedRoute(locale, route);
      const alternates = {} as Record<string, string>;
      for (const other of locales) {
        alternates[other === 'es' ? 'es-DO' : other] = `${baseUrl}/${other}${localizedRoute(other, route)}`;
      }
      alternates['x-default'] = `${baseUrl}/es${localizedRoute('es', route)}`;
      sitemap.push({
        url: `${baseUrl}/${locale}${selfPath}`,
        lastModified: new Date('2026-10-09'),
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.5,
        alternates: { languages: alternates },
      });
    }
  }

  return sitemap;
}
