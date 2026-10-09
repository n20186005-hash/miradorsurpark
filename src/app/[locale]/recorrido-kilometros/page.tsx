import { setRequestLocale, getMessages } from 'next-intl/server';
import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';
import TopicPageView from '@/components/TopicPageView';

const baseUrl = 'https://www.miradorsurpark.com';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

function localizedPath(locale: string) {
  return locale === 'es' ? '/recorrido-kilometros' : '/route-kilometers';
}

function localizedUrl(locale: string) {
  return `${baseUrl}/${locale}${localizedPath(locale)}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = (await getMessages()) as any;
  const m = messages.recorrido;

  const alternates: Record<string, string> = {};
  for (const other of routing.locales) {
    alternates[other === 'es' ? 'es-DO' : other] = localizedUrl(other);
  }
  alternates['x-default'] = localizedUrl('es');

  return {
    title: m.metaTitle,
    description: m.metaDescription,
    alternates: {
      canonical: localizedUrl(locale),
      languages: alternates,
    },
  };
}

export default async function RecorridoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = (await getMessages()) as any;
  const m = messages.recorrido;
  const selfUrl = localizedUrl(locale);
  const homeUrl = `${baseUrl}/${locale}`;

  const faqItems = (m.faq || []) as Array<{ q: string; a: string }>;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: m.homeLabel, item: homeUrl },
          { '@type': 'ListItem', position: 2, name: m.heroTitle, item: selfUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqItems.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TopicPageView />
    </>
  );
}
