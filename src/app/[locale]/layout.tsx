import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import type { Metadata, Viewport } from 'next';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#3a7a8d',
};

const baseUrl = 'https://miradorsurpark.com';
const heroImage = `${baseUrl}/gallery/mirador-del-sur-joaquin-balaguer-park%20(1).jpg`;

const zhUrl = `${baseUrl}/zh`;
const enUrl = `${baseUrl}/en`;
const esUrl = `${baseUrl}/es`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;

  let selfUrl = esUrl;
  if (locale === 'en') selfUrl = enUrl;
  else if (locale === 'zh') selfUrl = zhUrl;

  const localeMap: Record<string, string> = {
    zh: 'zh_CN',
    en: 'en_US',
    es: 'es_MX',
  };

  return {
    title: messages.meta.title,
    description: messages.meta.description,
    alternates: {
      canonical: selfUrl,
      languages: {
        es: esUrl,
        en: enUrl,
        zh: zhUrl,
        'x-default': esUrl,
      },
    },
    openGraph: {
      title: messages.meta.title,
      description: messages.meta.description,
      url: selfUrl,
      siteName: 'Mirador Del Sur Joaquín Balaguer Park',
      locale: localeMap[locale] || 'es_MX',
      type: 'website',
      images: [
        {
          url: heroImage,
          alt: 'Mirador Del Sur Joaquín Balaguer Park (Mirador Sur) - vista principal en Santo Domingo',
        },
      ],
    },
    icons: {
      icon: [
        { url: '/icons/icon.svg', type: 'image/svg+xml' },
        { url: '/icons/icon-192.png', type: 'image/png', sizes: '192x192' },
        { url: '/icons/icon-512.png', type: 'image/png', sizes: '512x512' },
      ],
      apple: '/icons/icon-192.png',
    },
    manifest: `${baseUrl}/manifest.webmanifest`,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  const langMap: Record<string, string> = {
    zh: 'zh-CN',
    en: 'en',
    es: 'es',
  };

  const inLanguage = langMap[locale] || 'es';

  let selfUrl = esUrl;
  if (locale === 'en') selfUrl = enUrl;
  else if (locale === 'zh') selfUrl = zhUrl;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        url: baseUrl,
        name: 'Mirador Del Sur Joaquín Balaguer Park',
        description: messages.meta.description as string,
      },
      {
        '@type': 'Organization',
        '@id': `${baseUrl}/#organization`,
        name: 'Mirador Del Sur Joaquín Balaguer Park',
        url: baseUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${baseUrl}/icons/icon.svg`,
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${selfUrl}/#webpage`,
        url: selfUrl,
        name: messages.meta.title as string,
        description: messages.meta.description as string,
        inLanguage,
        isPartOf: { '@id': `${baseUrl}/#website` },
        about: { '@id': `${baseUrl}/#attraction` },
        datePublished: '2026-09-09',
        dateModified: '2026-09-09',
      },
      {
        '@type': ['TouristAttraction', 'Park'],
        '@id': `${baseUrl}/#attraction`,
        name: 'Mirador Del Sur Joaquín Balaguer Park',
        alternateName: [
          'Mirador Sur',
          'Parque Mirador Sur',
          'Mirador Del Sur Joaquín Balaguer Park (Santo Domingo)',
        ],
        description: messages.meta.description as string,
        url: baseUrl,
        image: [heroImage],
        isAccessibleForFree: true,
        telephone: '+18494058062',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Av. Anacaona &',
          addressLocality: 'Santo Domingo',
          addressRegion: 'Distrito Nacional',
          addressCountry: 'DO',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 18.4419883,
          longitude: -69.9603658,
        },
        hasMap: 'https://maps.app.goo.gl/cvGCS5qR3JAJubzo6',
        sameAs: [
          'https://maps.app.goo.gl/cvGCS5qR3JAJubzo6',
          'https://adn.gob.do/3442-2/',
        ],
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '00:00',
          closes: '23:59',
        },
        amenityFeature: [
          {
            '@type': 'LocationFeatureSpecification',
            name: 'Área para Perros / Dog Park',
            value: true,
          },
          {
            '@type': 'LocationFeatureSpecification',
            name: 'Ruta de Ciclismo / Biking Trail',
            value: true,
          },
          {
            '@type': 'LocationFeatureSpecification',
            name: 'Zona de Picnic / Picnic Area',
            value: true,
          },
        ],
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.7',
          reviewCount: '19352',
          bestRating: '5',
        },
        touristType: ['Park', 'Urban park'],
      },
    ],
  };

  return (
    <html lang={inLanguage} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var COOKIE_KEY = 'cookiePrefs';
                function loadAnalytics() {
                  if (window.__miradorGaLoaded) return;
                  window.__miradorGaLoaded = true;
                  var s = document.createElement('script');
                  s.async = true;
                  s.src = 'https://www.googletagmanager.com/gtag/js?id=G-HXM22WWPKP';
                  document.head.appendChild(s);
                  window.dataLayer = window.dataLayer || [];
                  function gtag() { window.dataLayer.push(arguments); }
                  window.gtag = gtag;
                  gtag('js', new Date());
                  gtag('config', 'G-HXM22WWPKP', { anonymize_ip: true });
                }
                try {
                  var prefs = JSON.parse(localStorage.getItem(COOKIE_KEY) || 'null');
                  if (prefs && prefs.analytics) loadAnalytics();
                } catch(e) {}
                window.addEventListener('consent-updated', function(e) {
                  try {
                    var detail = e.detail || {};
                    if (detail.analytics) loadAnalytics();
                  } catch(err) {}
                });
              })();
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                if (!('serviceWorker' in navigator)) return;
                var host = location.hostname;
                if (host === 'localhost' || host === '127.0.0.1') return;
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').catch(function() {});
                });
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
