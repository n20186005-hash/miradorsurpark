import { MetadataRoute } from 'next';
import { mapPath } from '@/data/travel-map-path';
import { nearbyAlternates, nearbyPlaces } from '@/data/nearby';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.miradorsurpark.com';
  const locales = ['es', 'en', 'zh'];
  const routes = ['', '/recorrido-kilometros', '/privacy-policy', '/terms-of-service', '/cookie-settings'];

  const sitemap: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of routes) {
      const selfPath = route;
      const alternates = {} as Record<string, string>;
      for (const other of locales) {
        alternates[other === 'es' ? 'es-DO' : other] = `${baseUrl}/${other}${route}`;
      }
      alternates['x-default'] = `${baseUrl}/es${route}`;
      sitemap.push({
        url: `${baseUrl}/${locale}${selfPath}`,
        lastModified: new Date('2026-10-09'),
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.5,
        alternates: { languages: alternates },
      });
    }
  }

  for (const locale of locales) {
    for (const slug of [undefined, ...nearbyPlaces.map((place) => place.slug)]) {
      const { canonical, languages } = nearbyAlternates(locale, slug);
      sitemap.push({ url: canonical, alternates: { languages } });
    }
  }

  const mapLanguages = Object.fromEntries(locales.map((locale) => [
    locale === 'es' ? 'es-DO' : locale, `${baseUrl}/${locale}${mapPath}`,
  ]));
  mapLanguages['x-default'] = `${baseUrl}/es${mapPath}`;
  for (const locale of locales) {
    sitemap.push({ url: `${baseUrl}/${locale}${mapPath}`, alternates: { languages: mapLanguages } });
  }

  return sitemap;
}
