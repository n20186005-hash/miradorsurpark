import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { baseUrl, mapsQuery, nearbyAlternates, nearbyPath, nearbyPlaces } from '@/data/nearby';
import { nearbyCopy } from '@/data/nearby-copy';
import { visitDetails } from '@/data/nearby-visit';
import { editorialCopy, editorialDetails } from '@/data/nearby-editorial';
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
  const editorial = editorialCopy[locale];
  const detail = editorialDetails[slug];
  const next = getPlace(detail.next);
  const nextPath = nearbyPath(locale, next.slug);
  const walkable = (place.area === 'old' && next.area === 'old')
    || (place.address.startsWith('Plaza de la Cultura') && next.address.startsWith('Plaza de la Cultura'))
    || (place.slug === 'plaza-de-la-cultura' && next.address.startsWith('Plaza de la Cultura'))
    || place.slug === 'obelisco-macho';
  const onward = `https://www.google.com/maps/dir/?api=1&origin=${query}&destination=${mapsQuery(next)}${walkable ? '&travelmode=walking' : ''}`;
  const group = nearbyPlaces.filter((entry) => entry.area === place.area);
  const related = group[(group.findIndex((entry) => entry.slug === slug) + 1) % group.length];
  const canonical = baseUrl + nearbyPath(locale, slug);
  const nextLink = <a href={nextPath} className={nearbyLink} style={nearbyLinkStyle}>{next.name[locale]}</a>;
  const questions = [...copy.questions.slice(0, 4), editorial.routeQuestion, editorial.cameraQuestion];
  const answers = [
    tip,
    access,
    area[1],
    <a key="map" href={map} className={nearbyLink} style={nearbyLinkStyle}>{copy.reviewsLink}</a>,
    nextLink,
    detail.camera[locale],
  ];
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
        <a href={map} className={nearbyLink} style={nearbyLinkStyle}>{editorial.map.replace('{name}', name)}</a>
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
        <h2 className={nearbyHeading}>{editorial.about}</h2>
        <p className="leading-relaxed">{detail.history[locale]}</p>
        {visit?.operator && (
          <p className="mt-3">
            <span className="font-semibold mr-2">{copy.operator}</span>
            <a href={visit.website} className={nearbyLink} style={nearbyLinkStyle}>{visit.operator[locale]}</a>
          </p>
        )}
        <div className="mt-5 border-t pt-5" style={{ borderColor: 'var(--border-color)' }}>
          <h3 className="font-display text-xl font-semibold mb-2">{editorial.park}</h3>
          <p className="leading-relaxed mb-2">{editorial.parkText}</p>
          <a href="https://adn.gob.do/3442-2/" className={nearbyLink} style={nearbyLinkStyle}>{editorial.parkOffice}</a>
        </div>
      </section>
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
        <a href={directions} className={nearbyLink} style={nearbyLinkStyle}>{editorial.directions.replace('{name}', name)}</a>
      </section>
      <section>
        <h2 className={nearbyHeading}>{copy.route}</h2>
        <ol className="list-decimal pl-6 space-y-2">
          <li>{copy.first} <a href={map} className={nearbyLink} style={nearbyLinkStyle}>{editorial.map.replace('{name}', name)}</a></li>
          <li>{tip}</li>
          <li>
            {copy.last} {nextLink}
            <a href={onward} className={`block mt-1 ${nearbyLink}`} style={nearbyLinkStyle}>
              {(walkable ? editorial.walk : editorial.onward).replace('{name}', next.name[locale])}
            </a>
          </li>
        </ol>
        {related.slug !== next.slug && (
          <p className="mt-4">
            <span className="mr-2">{copy.next}</span>
            <a href={nearbyPath(locale, related.slug)} className={nearbyLink} style={nearbyLinkStyle}>{related.name[locale]}</a>
          </p>
        )}
      </section>
      <section>
        <h2 className={nearbyHeading}>{editorial.camera}</h2>
        <p>{detail.camera[locale]}</p>
      </section>
      <section>
        <h2 className={nearbyHeading}>{copy.reviews}</h2>
        <a href={map} className={nearbyLink} style={nearbyLinkStyle}>{copy.reviewsLink}</a>
      </section>
      <section>
        <h2 className={nearbyHeading}>{copy.faq}</h2>
        <div className="space-y-3">
          {questions.map((question, index) => (
            <details key={question} className="rounded-xl p-5" style={nearbyCardStyle}>
              <summary className="cursor-pointer font-medium">{question}</summary>
              <div className="mt-2">{answers[index]}</div>
            </details>
          ))}
        </div>
      </section>
    </NearbyLayout>
  );
}
