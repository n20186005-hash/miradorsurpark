import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { baseUrl, mapsQuery, nearbyAlternates, nearbyPath, nearbyPlaces, photoUrl } from '@/data/nearby';
import { nearbyVisitNotes } from '@/data/nearby-visit-notes';
import { visitorCopy } from '@/data/nearby-visitor-copy';
import { expandedGuides } from '@/data/nearby-guide-details';
import { nearbyConnections } from '@/data/nearby-connections';
import { nearbyCopy } from '@/data/nearby-copy';
import { nearbyRatings } from '@/data/nearby-ratings';
import { visitDetails } from '@/data/nearby-visit';
import { admissions, plans, practicalCopy } from '@/data/nearby-practical';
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
      ...(place.image && { images: [photoUrl(place.image)] }),
    },
  };
}

export default async function NearbyDetail({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const place = getPlace(slug);
  const copy = nearbyCopy[locale];
  const visitor = visitorCopy[locale];
  const area = copy.areas[place.area as keyof typeof copy.areas];
  const visit = visitDetails[slug];
  const rating = nearbyRatings[slug];
  const ratingLocale = locale === 'es' ? 'es-DO' : locale;
  const formatRating = new Intl.NumberFormat(ratingLocale);
  const ratingScore = rating && `${formatRating.format(rating.score)}/5 (${formatRating.format(rating.count)})`;
  const ratingDate = rating && new Intl.DateTimeFormat(ratingLocale, { dateStyle: 'medium', timeZone: 'UTC' })
    .format(new Date(rating.readOn));
  const practical = practicalCopy[locale];
  const plan = plans[slug];
  const kind = plan.kind as keyof typeof practical.types;
  const admission = admissions[slug];
  const hours = admission?.hours?.[locale] ?? visit?.hours?.[locale] ?? practical.hoursByKind[kind];
  const tickets = admission?.price?.[locale] ?? practical.priceByKind[kind];
  const access = copy.types[place.type as keyof typeof copy.types];
  const notes = nearbyVisitNotes[slug];
  const transport = visit?.transport?.[locale] ?? area[1];
  const approach = expandedGuides[slug]?.[locale]?.approach ?? notes?.walk[locale];
  const duration = `${plan.minutes} ${practical.minutes}`;
  const lodging = practical.lodging[place.area as keyof typeof practical.lodging];
  const name = place.name[locale];
  const guide = place.guide[locale];
  const tip = place.tip[locale];
  const query = mapsQuery(place);
  const map = `https://www.google.com/maps/search/?api=1&query=${query}`;
  const arrival = `https://www.google.com/maps/dir/?api=1&destination=${query}`;
  const directions = `https://www.google.com/maps/dir/?api=1&origin=Parque+Mirador+Sur+Santo+Domingo&destination=${query}`;
  const editorial = editorialCopy[locale];
  const detail = editorialDetails[slug];
  const expanded = expandedGuides[slug]?.[locale];
  const extraPhoto = notes?.extraPhoto;
  const architecture = expanded?.architecture ?? notes?.architecture?.[locale];
  const next = getPlace(detail.next);
  const connection = nearbyConnections[slug];
  const connectedPlace = connection ? getPlace(connection.destination) : undefined;
  const nextPath = nearbyPath(locale, next.slug);
  const walkable = (place.area === 'old' && next.area === 'old')
    || (place.address.startsWith('Plaza de la Cultura') && next.address.startsWith('Plaza de la Cultura'))
    || (place.slug === 'plaza-de-la-cultura' && next.address.startsWith('Plaza de la Cultura'))
    || (place.slug === 'plaza-guibia' && next.slug === 'palacio-de-bellas-artes')
    || (place.slug === 'mercado-modelo' && next.slug === 'barrio-chino')
    || (place.slug === 'barrio-chino' && next.slug === 'mercado-modelo')
    || (place.slug === 'fuerte-san-jose' && next.slug === 'monumento-montesinos')
    || place.slug === 'obelisco-hembra'
    || place.slug === 'parque-hostos'
    || place.slug === 'fuerte-san-gil'
    || (place.slug === 'monumento-montesinos' && next.slug === 'regina-angelorum')
    || place.slug === 'teatro-nacional-eduardo-brito'
    || place.slug === 'obelisco-macho';
  const onward = `https://www.google.com/maps/dir/?api=1&origin=${query}&destination=${mapsQuery(next)}${walkable ? '&travelmode=walking' : ''}`;
  const group = nearbyPlaces.filter((entry) => entry.area === place.area);
  const related = group[(group.findIndex((entry) => entry.slug === slug) + 1) % group.length];
  const canonical = baseUrl + nearbyPath(locale, slug);
  const nextLink = <a href={nextPath} className={nearbyLink} style={nearbyLinkStyle}>{next.name[locale]}</a>;
  const questions = [...copy.questions.slice(0, 4), editorial.routeQuestion, editorial.cameraQuestion,
    practical.timingQuestion, practical.ticketQuestion, practical.lodgingQuestion, visitor.arrivalQuestion, visitor.connectionQuestion];
  const answers = [
    tip,
    hours,
    approach ?? transport,
    <a key="map" href={map} className={nearbyLink} style={nearbyLinkStyle}>{copy.reviewsLink}</a>,
    nextLink,
    detail.camera[locale],
    duration,
    tickets,
    lodging,
    <p key="driver-address">
      {visitor.arrivalHint}{' '}<span translate="no">{place.address}</span>{' '}
      <a href={arrival} className={nearbyLink} style={nearbyLinkStyle}>{visitor.location}</a>
    </p>,
    <p key="next-transport">
      {walkable ? visitor.walkHint : visitor.transferHint}{locale === 'zh' ? '' : ' '}
      <a href={onward} className={nearbyLink} style={nearbyLinkStyle}>{next.name[locale]}</a>
      {locale === 'zh' ? '。' : '.'}
    </p>,
  ];
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'TouristAttraction', name, description: guide, url: canonical, hasMap: map, address: place.address,
        ...(place.image && { image: photoUrl(place.image) }) },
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
        <p className="text-lg leading-relaxed mb-4">{practical.types[kind]} · {area[0]}</p>
        <p className="mb-4">{hours} · {duration}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a href={map} className={nearbyLink} style={nearbyLinkStyle}>{editorial.map.replace('{name}', name)}</a>
          <a href="#visitor-reviews" className={nearbyLink} style={nearbyLinkStyle}>{ratingScore ? `Tripadvisor · ${ratingScore}` : copy.reviews}</a>
        </div>
      </div>
      <section className="rounded-xl p-5 sm:p-7" style={nearbyCardStyle}>
        <h2 className={nearbyHeading}>{editorial.park}</h2>
        <p className="leading-relaxed mb-2">{editorial.parkText}</p>
        <p className="leading-relaxed mb-2">{editorial.parkHistory}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <a href="https://adn.gob.do/3442-2/" className={nearbyLink} style={nearbyLinkStyle}>{editorial.parkOffice}</a>
          <a href="tel:+18094826135" className={nearbyLink} style={nearbyLinkStyle}>+1 809-482-6135</a>
        </div>
      </section>
      {place.image && (
        <figure>
          <img src={place.image} alt={name} width={place.width} height={place.height} className="w-full max-h-[32rem] object-cover rounded-xl" />
          <figcaption className="mt-2 text-sm">
            <a href={place.source} className={nearbyLink} style={nearbyLinkStyle}>{copy.photo}</a>
            {place.alternatePhotoSource && (
              <>
                {' · '}
                <a href={place.alternatePhotoSource} className={nearbyLink} style={nearbyLinkStyle}>{editorial.currentPhoto}</a>
              </>
            )}
          </figcaption>
        </figure>
      )}
      <section>
        <h2 className={nearbyHeading}>{practical.intro}</h2>
        <p className="leading-relaxed">{guide}</p>
        {connection && connectedPlace && (
          <p className="mt-3 leading-relaxed">
            {connection.lead[locale]}{locale === 'zh' ? '' : ' '}
            <a href={nearbyPath(locale, connectedPlace.slug)} className={nearbyLink} style={nearbyLinkStyle}>
              {connectedPlace.name[locale]}
            </a>
            {locale === 'zh' ? '。' : '.'}
          </p>
        )}
      </section>
      <section>
        <h2 className={nearbyHeading}>{practical.advice}</h2>
        <p className="leading-relaxed">{plan.plan[locale]}</p>
      </section>
      <section>
        <h2 className={nearbyHeading}>{visitor.highlights}</h2>
        <p className="leading-relaxed">{notes?.focus[locale] ?? tip}</p>
      </section>
      <section className="rounded-xl p-5 sm:p-7" style={nearbyCardStyle}>
        <h2 className={nearbyHeading}>{editorial.about}</h2>
        <p className="leading-relaxed">{detail.history[locale]}</p>
        {visit?.operator && (
          <p className="mt-3">
            <span className="font-semibold mr-2">{copy.operator}</span>
            <a href={visit.website} className={nearbyLink} style={nearbyLinkStyle}>{visit.operator[locale]}</a>
          </p>
        )}
      </section>
      <section className="rounded-xl p-5 sm:p-7" style={nearbyCardStyle}>
        <h2 className={nearbyHeading}>{copy.basics}</h2>
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          <div><dt className="font-semibold">{visitor.officialName}</dt><dd lang="es" translate="no">{place.name.es}</dd></div>
          <div><dt className="font-semibold">{visitor.city}</dt><dd>{place.area === 'east' ? visitor.east : visitor.local}</dd></div>
          <div><dt className="font-semibold">{visitor.country}</dt><dd>{visitor.countryName}</dd></div>
          <div><dt className="font-semibold">{copy.address}</dt><dd translate="no">{place.address}</dd></div>
          <div><dt className="font-semibold">{practical.area}</dt><dd>{area[0]}</dd></div>
          <div><dt className="font-semibold">{practical.kind}</dt><dd>{practical.types[kind]}</dd></div>
          <div><dt className="font-semibold">{practical.duration}</dt><dd>{duration}</dd></div>
          <div><dt className="font-semibold">{copy.access}</dt><dd>{access}</dd></div>
          <div><dt className="font-semibold">{practical.hours}</dt><dd>{hours}</dd></div>
          <div><dt className="font-semibold">{practical.tickets}</dt><dd>{tickets}</dd></div>
          {admission?.phone && (
            <div>
              <dt className="font-semibold">{visitor.phone}</dt>
              <dd><a href={`tel:${admission.phone.replace(/[ -]/g, '')}`} className={nearbyLink} style={nearbyLinkStyle}>{admission.phone}</a></dd>
            </div>
          )}
          {visit && (
            <div>
              <dt className="font-semibold">{visit.operator ? copy.operator : copy.official}</dt>
              <dd><a href={visit.website} className={nearbyLink} style={nearbyLinkStyle}>{visit.operator?.[locale] ?? copy.official}</a></dd>
            </div>
          )}
        </dl>
      </section>
      <section>
        <h2 className={nearbyHeading}>{practical.hours}</h2>
        <p>{hours}</p>
        {admission?.hoursSource && <a href={admission.hoursSource} className={nearbyLink} style={nearbyLinkStyle}>{practical.source}</a>}
      </section>
      <section>
        <h2 className={nearbyHeading}>{practical.tickets}</h2>
        <p>{tickets}</p>
        {admission && <a href={admission.source} className={`inline-block mt-2 ${nearbyLink}`} style={nearbyLinkStyle}>{practical.source}</a>}
      </section>
      <section>
        <h2 className={nearbyHeading}>{copy.transport}</h2>
        <p className="mb-3">{transport}</p>
        {approach && approach !== transport && <p className="mb-3">{approach}</p>}
        <a href={directions} className={nearbyLink} style={nearbyLinkStyle}>{editorial.directions.replace('{name}', name)}</a>
      </section>
      <section>
        <h2 className={nearbyHeading}>{practical.experience}</h2>
        <h3 className="font-display text-xl font-semibold mb-2">{visitor.history}</h3>
        <p>{detail.history[locale]}</p>
        {architecture && (
          <>
            <h3 className="font-display text-xl font-semibold mt-4 mb-2">{visitor.architecture}</h3>
            <p>{architecture}</p>
          </>
        )}
        <h3 className="font-display text-xl font-semibold mt-4 mb-2">{visitor.experience}</h3>
        <p>{expanded?.observation ?? notes?.experience?.[locale] ?? plan.plan[locale]}</p>
      </section>
      <section>
        <h2 className={nearbyHeading}>{copy.route}</h2>
        <ol className="list-decimal pl-6 space-y-2">
          <li>{copy.first} <a href={map} className={nearbyLink} style={nearbyLinkStyle}>{editorial.map.replace('{name}', name)}</a></li>
          {expanded && <li>{expanded.approach}</li>}
          <li>{plan.plan[locale]}</li>
          {notes && notes.walk[locale] !== plan.plan[locale] && <li>{notes.walk[locale]}</li>}
          <li>
            {copy.last} {nextLink}
            <a href={onward} className={`block mt-1 ${nearbyLink}`} style={nearbyLinkStyle}>
              {(walkable ? editorial.walk : editorial.onward).replace('{name}', next.name[locale])}
            </a>
          </li>
        </ol>
        {related.slug !== slug && related.slug !== next.slug && (
          <p className="mt-4">
            <span className="mr-2">{copy.next}</span>
            <a href={nearbyPath(locale, related.slug)} className={nearbyLink} style={nearbyLinkStyle}>{related.name[locale]}</a>
          </p>
        )}
      </section>
      <section>
        <h2 className={nearbyHeading}>{practical.notice}</h2>
        <p>{practical.rules[kind]}</p>
      </section>
      <section>
        <h2 className={nearbyHeading}>{editorial.camera}</h2>
        <p>{detail.camera[locale]}</p>
        {notes && notes.photo[locale] !== detail.camera[locale] && <p className="mt-3">{notes.photo[locale]}</p>}
        {extraPhoto && (
          <figure className="mt-4">
            <img src={extraPhoto.image} alt={extraPhoto.alt[locale]} width={extraPhoto.width} height={extraPhoto.height} loading="lazy" className="w-full max-w-3xl h-auto rounded-xl" />
            <figcaption className="mt-2 text-sm">
              {extraPhoto.alt[locale]} · <a href={extraPhoto.source} className={nearbyLink} style={nearbyLinkStyle}>{editorial.currentPhoto}</a>
            </figcaption>
          </figure>
        )}
      </section>
      <section>
        <h2 className={nearbyHeading}>{practical.stays}</h2>
        <p>{lodging}</p>
      </section>
      <section id="visitor-reviews" className="scroll-mt-24">
        <h2 className={nearbyHeading}>{copy.reviews}</h2>
        {rating && (
          <p className="mb-2">
            <a href={rating.url} className={nearbyLink} style={nearbyLinkStyle}>Tripadvisor · {ratingScore}</a>
            {' · '}<time dateTime={rating.readOn}>{ratingDate}</time>
          </p>
        )}
        <a href={map} className={nearbyLink} style={nearbyLinkStyle}>{copy.reviewsLink}</a>
      </section>
      <section>
        <h2 className={nearbyHeading}>{copy.faq}</h2>
        <div className="space-y-3">
          {expanded && (
            <details className="rounded-xl p-5" style={nearbyCardStyle}>
              <summary className="cursor-pointer font-medium">{expanded.question}</summary>
              <div className="mt-2">{expanded.answer}</div>
            </details>
          )}
          {notes && (
            <details className="rounded-xl p-5" style={nearbyCardStyle}>
              <summary className="cursor-pointer font-medium">{notes.question[locale]}</summary>
              <div className="mt-2">
                {notes.answer[locale]}
                {notes.questionSource && (
                  <a href={notes.questionSource} className={`block mt-2 ${nearbyLink}`} style={nearbyLinkStyle}>{copy.official}</a>
                )}
              </div>
            </details>
          )}
          {notes?.extraQuestion && notes.extraAnswer && (
            <details className="rounded-xl p-5" style={nearbyCardStyle}>
              <summary className="cursor-pointer font-medium">{notes.extraQuestion[locale]}</summary>
              <div className="mt-2">{notes.extraAnswer[locale]}</div>
            </details>
          )}
          {questions.map((question, index) => (
            <details key={question} className="rounded-xl p-5" style={nearbyCardStyle}>
              <summary className="cursor-pointer font-medium">{question}</summary>
              <div className="mt-2">{answers[index]}</div>
            </details>
          ))}
        </div>
      </section>
      <section>
        <h2 className={nearbyHeading}>{practical.map}</h2>
        <p className="mb-2" translate="no">{place.address}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a href={map} className={nearbyLink} style={nearbyLinkStyle}>{editorial.map.replace('{name}', name)}</a>
          <a href={arrival} className={nearbyLink} style={nearbyLinkStyle}>{editorial.onward.replace('{name}', name)}</a>
        </div>
      </section>
    </NearbyLayout>
  );
}
