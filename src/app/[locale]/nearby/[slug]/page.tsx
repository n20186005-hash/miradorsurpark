import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { baseUrl, mapsQuery, nearbyAlternates, nearbyPath, nearbyPlaces } from '@/data/nearby';
import { nearbyCopy } from '@/data/nearby-copy';
import { visitDetails } from '@/data/nearby-visit';
import NearbyLayout, { nearbyCardStyle, nearbyHeading, nearbyLink, nearbyLinkStyle } from '@/components/NearbyLayout';

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => nearbyPlaces.map(({ slug }) => ({ locale, slug })));
}

function getPlace(slug: string) {
  const place = nearbyPlaces.find((entry) => entry.slug === slug);
  if (!place) notFound();
  return place;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const place = getPlace(slug);
  const title = place.name[locale];
  const description = place.guide[locale];
  const alternates = nearbyAlternates(locale, slug);
  return {
    title, description, alternates,
    openGraph: {
      title, description, url: alternates.canonical,
      ...(place.image && { images: [baseUrl + place.image] }),
    },
  };
}

export default async function NearbyDetail({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const place = getPlace(slug);
  const copy = nearbyCopy[locale];
  const area = copy.areas[place.area as keyof typeof copy.areas];
  const visit = visitDetails[slug];
  const access = visit?.hours?.[locale] ?? copy.types[place.type as keyof typeof copy.types];
  const name = place.name[locale];
  const guide = place.guide[locale];
  const tip = place.tip[locale];
  const query = mapsQuery(place);
  const map = `https://www.google.com/maps/search/?api=1&query=${query}`;
  const directions = `https://www.google.com/maps/dir/?api=1&origin=Parque+Mirador+Sur+Santo+Domingo&destination=${query}`;
  const group = nearbyPlaces.filter((entry) => entry.area === place.area);
  const next = group[(group.findIndex((entry) => entry.slug === slug) + 1) % group.length];
  const nextPath = nearbyPath(locale, next.slug);
  const canonical = baseUrl + nearbyPath(locale, slug);
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'TouristAttraction', name, description: guide, url: canonical, hasMap: map, address: place.address,
        ...(place.image && { image: baseUrl + place.image }) },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: copy.home, item: `${baseUrl}/${locale}` },
          { '@type': 'ListItem', position: 2, name: copy.directory, item: baseUrl + nearbyPath(locale) },
          { '@type': 'ListItem', position: 3, name, item: canonical },
        ],
      },
    ],
  };

  return (
    <NearbyLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
      <div>
        <a href={nearbyPath(locale)} className={nearbyLink} style={nearbyLinkStyle}>{copy.directory}</a>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-4 mb-3">{name}</h1>
        <p className="text-lg leading-relaxed mb-4">{guide}</p>
        <a href={map} className={nearbyLink} style={nearbyLinkStyle}>{copy.map}</a>
      </div>
      {place.image && (
        <figure>
          <img src={place.image} alt={name} width={place.width} height={place.height} className="w-full max-h-[32rem] object-cover rounded-xl" />
          <figcaption className="mt-2 text-sm">
            <a href={place.source} className={nearbyLink} style={nearbyLinkStyle}>{copy.photo}</a>
          </figcaption>
        </figure>
      )}
      <section className="rounded-xl p-5 sm:p-7" style={nearbyCardStyle}>
        <h2 className={nearbyHeading}>{copy.basics}</h2>
        <dl className="space-y-4">
          <div><dt className="font-semibold">{copy.address}</dt><dd>{place.address}</dd></div>
          <div><dt className="font-semibold">{copy.access}</dt><dd>{access}</dd></div>
          {visit && (
            <div>
              <dt className="font-semibold">{visit.operator ? copy.operator : copy.official}</dt>
              <dd><a href={visit.website} className={nearbyLink} style={nearbyLinkStyle}>{visit.operator?.[locale] ?? copy.official}</a></dd>
            </div>
          )}
        </dl>
      </section>
      <section>
        <h2 className={nearbyHeading}>{copy.transport}</h2>
        <p className="mb-3">{area[1]}</p>
        <a href={directions} className={nearbyLink} style={nearbyLinkStyle}>{copy.directions}</a>
      </section>
      <section>
        <h2 className={nearbyHeading}>{copy.route}</h2>
        <ol className="list-decimal pl-6 space-y-2">
          <li>{copy.first}</li><li>{guide}</li><li>{tip}</li>
          <li>{copy.last} <a href={nextPath} className={nearbyLink} style={nearbyLinkStyle}>{next.name[locale]}</a></li>
        </ol>
      </section>
      <section>
        <h2 className={nearbyHeading}>{copy.reviews}</h2>
        <a href={map} className={nearbyLink} style={nearbyLinkStyle}>{copy.reviewsLink}</a>
      </section>
      <section>
        <h2 className={nearbyHeading}>{copy.faq}</h2>
        <div className="space-y-3">
          {[tip, access, area[1], <a key="map" href={map} className={nearbyLink} style={nearbyLinkStyle}>{copy.reviewsLink}</a>,
            <a key="next" href={nextPath} className={nearbyLink} style={nearbyLinkStyle}>{next.name[locale]}</a>].map((answer, index) => (
            <details key={copy.questions[index]} className="rounded-xl p-5" style={nearbyCardStyle}>
              <summary className="cursor-pointer font-medium">{copy.questions[index]}</summary>
              <div className="mt-2">{answer}</div>
            </details>
          ))}
        </div>
      </section>
    </NearbyLayout>
  );
}
