import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Footer from '@/components/Footer';
import { nearbyPath } from '@/data/nearby-path';
import { lodging, mapCopy, questions, routes, sources } from '@/data/travel-map';
import { mapPath, mapTitle } from '@/data/travel-map-path';
import { routing, type Locale } from '@/i18n/routing';

const site = 'https://www.miradorsurpark.com';
const languages = { es: 'Español', en: 'English', zh: '中文' };

type Props = { params: Promise<{ locale: Locale }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const alternates = Object.fromEntries(routing.locales.map((lang) => [
    lang === 'es' ? 'es-DO' : lang, `${site}/${lang}${mapPath}`,
  ]));
  return {
    title: mapTitle[locale],
    description: mapCopy.description[locale],
    alternates: {
      canonical: `${site}/${locale}${mapPath}`,
      languages: { ...alternates, 'x-default': `${site}/es${mapPath}` },
    },
  };
}

export default async function TravelMapPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const linkClass = 'underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';

  return (
    <>
      <main className="mx-auto max-w-4xl space-y-10 px-5 py-8 sm:px-8">
        <nav className="flex flex-wrap justify-between gap-4 text-sm">
          <a className={linkClass} href={`/${locale}`}>{mapCopy.home[locale]}</a>
          <ul className="flex flex-wrap gap-4">
            {routing.locales.map((lang) => (
              <li key={lang}>
                <a className={linkClass} href={`/${lang}${mapPath}`} lang={lang}
                  hrefLang={lang === 'es' ? 'es-DO' : lang} aria-current={lang === locale ? 'page' : undefined}>
                  {languages[lang]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <header className="space-y-3">
          <h1 className="font-display text-3xl font-bold sm:text-5xl">{mapTitle[locale]}</h1>
          <p className="max-w-prose text-lg">{mapCopy.intro[locale]}</p>
        </header>
        <figure className="space-y-3">
          <svg viewBox="0 0 420 316" role="img" aria-labelledby="mirador-map-title" className="block h-auto w-full max-w-2xl rounded-2xl">
            <title id="mirador-map-title">{mapCopy.map[locale]}</title>
            <rect width="420" height="316" fill="#f7efe1" />
            <path d="M0 128 Q102 146 177 131 T292 134 Q351 136 404 104 L420 117 V168 H0Z" fill="#c8e5e7" />
            <path d="M404 104 Q398 80 411 66 T410 15" fill="none" stroke="#9bc8d3" strokeWidth="5" />
            <rect x="11" y="172" width="398" height="134" rx="12" fill="#fff7e8" stroke="#a49678" />
            <path d="M12 290 Q54 294 108 294 T409 285 V305 H12Z" fill="#c8e5e7" />
            <path d="M20 81V44l-6 9m6-9 6 9" fill="none" stroke="#374151" strokeWidth="2" />
            <g fontSize="13" fill="#284c52">
              <text x="15" y="36">N</text>
              <text x="190" y="158" textAnchor="middle">{mapCopy.coast[locale]}</text>
              <text x="151" y="196">{mapCopy.rural[locale]}</text>
            </g>
            {routes.map(({ id, color, stops }) => (
              <g key={id}>
                <polyline points={stops.map(({ at }) => at.join(',')).join(' ')}
                  fill="none" stroke={color} strokeWidth="3" strokeDasharray="5 4" />
                {stops.map(({ at: [x, y] }, i) => (
                  <g key={i}>
                    <circle cx={x} cy={y} r="10" fill={color} stroke="#fff7e8" strokeWidth="1.5" />
                    <text x={x} y={y} dy=".34em" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">
                      {id}{i + 1}
                    </text>
                  </g>
                ))}
              </g>
            ))}
          </svg>
          <figcaption className="text-sm">{mapCopy.map[locale]}</figcaption>
          <ol className="flex flex-wrap gap-x-5 gap-y-3">
            {routes.map(({ id, color, title }) => (
              <li key={id}>
                <a className={linkClass} href={`#route-${id}`}>
                  <span style={{ backgroundColor: color }} className="mr-2 inline-grid h-6 w-6 place-items-center rounded-full text-sm font-bold text-white">{id}</span>
                  {title[locale]}
                </a>
              </li>
            ))}
          </ol>
        </figure>
        <p className="text-sm">{mapCopy.timing[locale]}</p>
        {routes.map(({ id, color, title, duration, stops, advice }) => (
          <section key={id} id={`route-${id}`} className="space-y-4 rounded-2xl border p-5 sm:p-7"
            style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)', borderTop: `4px solid ${color}` }}>
            <header>
              <h2 className="font-display text-2xl font-bold">{id}. {title[locale]}</h2>
              <p className="mt-1 font-medium">{duration[locale]}</p>
            </header>
            <ol className="space-y-4">
              {stops.map(({ name, slug, visit }, i) => (
                <li key={i}>
                  <h3 className="font-semibold">
                    {id}{i + 1}{' '}
                    {slug ? <a className={linkClass} href={nearbyPath(locale, slug)}>{name[locale]}</a> : name[locale]}
                  </h3>
                  <p>{visit[locale]}</p>
                </li>
              ))}
            </ol>
            <p>{advice[locale]}</p>
            {id === 'B' && (
              <>
                <a className={linkClass} href={`/${locale}/recorrido-kilometros`}>{mapCopy.park[locale]}</a>
                <aside aria-labelledby="mirador-lodging-heading" className="space-y-3 border-t pt-4"
                  style={{ borderColor: 'var(--border-color)' }}>
                  <h3 id="mirador-lodging-heading" className="text-lg font-semibold">{lodging.title[locale]}</h3>
                  <p>{lodging.detail[locale]}</p>
                  <p id="mirador-lodging-disclosure" className="text-sm">{lodging.disclosure[locale]}</p>
                  <a href={lodging.href} rel="sponsored" aria-describedby="mirador-lodging-disclosure"
                    style={{ outlineColor: 'var(--text-primary)' }}
                    className="flex min-h-[64px] w-full items-center justify-center rounded-xl bg-[#123454] px-4 py-3 text-center font-semibold text-white underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:w-fit">
                    {lodging.cta[locale]}
                  </a>
                  <p className="text-sm">{lodging.booking[locale]}</p>
                  <p className="text-sm">{lodging.tracking[locale]}</p>
                  <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    <li><a className={linkClass} href={`/${locale}/privacy-policy`}>{lodging.sitePolicyLabel[locale]}</a></li>
                    <li><a className={linkClass} href={lodging.providerPolicy[locale]}>{lodging.providerPolicyLabel[locale]}</a></li>
                  </ul>
                </aside>
              </>
            )}
          </section>
        ))}
        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">{mapCopy.tips[locale]}</h2>
          <p>{mapCopy.practical[locale]}</p>
        </section>
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold">{mapCopy.faq[locale]}</h2>
          <dl className="space-y-4">
            {questions.map(([q, a]) => (
              <div key={q.en}>
                <dt className="font-semibold">{q[locale]}</dt>
                <dd>{a[locale]}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">{mapCopy.sources[locale]}</h2>
          <ul className="space-y-2">
            {sources.map(([label, url]) => <li key={url}><a className={linkClass} href={url}>{label[locale]}</a></li>)}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
