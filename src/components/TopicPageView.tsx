'use client';

import { useLocale, useTranslations } from 'next-intl';
import type { Locale } from '@/i18n/routing';
import { nearbyPath } from '@/data/nearby-path';
import { nearbyCopy } from '@/data/nearby-copy';
import Reviews from './Reviews';
import { Link } from '@/i18n/routing';
import Header from './Header';
import Footer from './Footer';

export default function TopicPageView() {
  const t = useTranslations('recorrido');
  const locale = useLocale() as Locale;
  const copy = nearbyCopy[locale];
  const fact = t.raw('facts') as Record<string, string>;
  const getThere = t.raw('getThere') as Record<string, string>;
  const faq = (t.raw('faq') as Array<{ q: string; a: string }>) ?? [];
  const factItems = [
    { label: fact.length, value: fact.lengthValue },
    { label: fact.roundTrip, value: fact.roundTripValue },
    { label: fact.corridor, value: fact.corridorValue },
    { label: fact.surface, value: fact.surfaceValue },
    { label: fact.use, value: fact.useValue },
  ];
  const transitItems = [
    { label: getThere.airport, value: getThere.airportText },
    { label: getThere.center, value: getThere.centerText },
    { label: getThere.car, value: getThere.carText },
    { label: getThere.transit, value: getThere.transitText },
  ];

  return (
    <>
      <Header solid />
      <main>
        <section
          className="section-padding pt-32 sm:pt-36"
          style={{ background: 'var(--bg)' }}
        >
          <div className="max-w-4xl mx-auto px-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium mb-6 transition-colors"
              style={{ color: 'var(--accent)' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              {t('backHome')}
            </Link>

            <h1
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-3"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('heroTitle')}
            </h1>
            <p className="text-lg mb-6" style={{ color: 'var(--text-muted)' }}>
              {t('heroSubtitle')}
            </p>
            <p
              className="text-base leading-relaxed max-w-3xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t('intro')}
            </p>
            <p className="mt-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {t('management')} <a href="https://adn.gob.do/" className="underline underline-offset-4">{t('managementName')}</a>
            </p>
            <a href={nearbyPath(locale)} className="inline-block mt-3 underline underline-offset-4" style={{ color: 'var(--accent)' }}>
              {copy.title}
            </a>
          </div>
        </section>

        <section className="section-padding" style={{ background: 'var(--card-bg)' }}>
          <div className="max-w-4xl mx-auto px-4">
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold mb-6"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('factsTitle')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {factItems.map((f) => (
                <div
                  key={f.label}
                  className="rounded-xl p-5"
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <div className="text-xs uppercase tracking-wide mb-1" style={{ color: 'var(--text-muted)' }}>
                    {f.label}
                  </div>
                  <div className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {f.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding" style={{ background: 'var(--bg)' }}>
          <div className="max-w-4xl mx-auto px-4 space-y-10">
            <div>
              <h2
                className="font-display text-2xl sm:text-3xl font-semibold mb-4"
                style={{ color: 'var(--text-primary)' }}
              >
                {t('startEndTitle')}
              </h2>
              <p className="leading-relaxed max-w-3xl" style={{ color: 'var(--text-secondary)' }}>
                {t('startEnd')}
              </p>
            </div>
            <div>
              <h2
                className="font-display text-2xl sm:text-3xl font-semibold mb-4"
                style={{ color: 'var(--text-primary)' }}
              >
                {t('walkCycleTitle')}
              </h2>
              <p className="leading-relaxed max-w-3xl" style={{ color: 'var(--text-secondary)' }}>
                {t('walkCycle')}
              </p>
            </div>
            <div>
              <h2
                className="font-display text-2xl sm:text-3xl font-semibold mb-4"
                style={{ color: 'var(--text-primary)' }}
              >
                {t('getThereTitle')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {transitItems.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl p-5"
                    style={{
                      background: 'var(--card-bg)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <div className="font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                      {item.label}
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding" style={{ background: 'var(--card-bg)' }}>
          <div className="max-w-4xl mx-auto px-4">
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold mb-6"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('faqTitle')}
            </h2>
            <div className="space-y-3">
              {faq.map((item, i) => (
                <details
                  key={i}
                  className="rounded-xl p-5"
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <summary className="cursor-pointer font-medium" style={{ color: 'var(--text-primary)' }}>
                    {item.q}
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <Reviews />
      </main>
      <Footer />
    </>
  );
}
