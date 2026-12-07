import { nearbyPath } from './nearby-path';
export { nearbyPath } from './nearby-path';
import records from './nearby-places.json';

export const baseUrl = 'https://www.miradorsurpark.com';
export const nearbyPlaces = records;
export type NearbyPlace = (typeof records)[number];

export function nearbyAlternates(locale: string, slug?: string) {
  return {
    canonical: baseUrl + nearbyPath(locale, slug),
    languages: {
      'es-DO': baseUrl + nearbyPath('es', slug),
      en: baseUrl + nearbyPath('en', slug),
      zh: baseUrl + nearbyPath('zh', slug),
      'x-default': baseUrl + nearbyPath('es', slug),
    },
  };
}

export function mapsQuery(place: NearbyPlace) {
  return encodeURIComponent(`${place.name.es}, ${place.address}, República Dominicana`);
}

export function photoUrl(image: string) {
  return new URL(image, baseUrl).href;
}
