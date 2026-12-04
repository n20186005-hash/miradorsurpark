import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { nearbyAlternates, nearbyPath, nearbyPlaces } from '@/data/nearby';
import { nearbyCopy } from '@/data/nearby-copy';
import NearbyLayout, { nearbyCardStyle, nearbyHeading, nearbyLink, nearbyLinkStyle } from '@/components/NearbyLayout';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { title, description } = nearbyCopy[locale];
  return { title, description, alternates: nearbyAlternates(locale) };
}

export default async function NearbyDirectory({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = nearbyCopy[locale];

  return (
    <NearbyLayout>
      <div>
        <a href={`/${locale}`} className={nearbyLink} style={nearbyLinkStyle}>{copy.home}</a>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-4 mb-3">{copy.title}</h1>
        <p className="leading-relaxed">{copy.description}</p>
      </div>
      {Object.entries(copy.areas).map(([area, [label]]) => (
        <section key={area}>
          <h2 className={nearbyHeading}>{label}</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {nearbyPlaces.filter((place) => place.area === area).map((place) => (
              <li key={place.slug} className="rounded-xl p-5" style={nearbyCardStyle}>
                <a href={nearbyPath(locale, place.slug)} className={nearbyLink} style={nearbyLinkStyle}>
                  {place.name[locale]}
                </a>
                <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>{place.address}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </NearbyLayout>
  );
}
