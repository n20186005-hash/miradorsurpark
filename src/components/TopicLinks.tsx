'use client';

import { useLocale, useTranslations } from 'next-intl';
import { mapPath, mapTitle } from '@/data/travel-map-path';
import { nearbyPath } from '@/data/nearby-path';
import { nearbyCopy } from '@/data/nearby-copy';
import { Link, type Locale } from '@/i18n/routing';

type NearbyLink = { href: string; name: string };

export default function TopicLinks({ nearbyLinks }: { nearbyLinks: NearbyLink[] }) {
  const t = useTranslations('topicLink');
  const locale = useLocale() as Locale;

  return (
    <section className="section-padding" style={{ background: 'var(--bg)' }}>
      <div className="max-w-5xl mx-auto px-4">
        <div
          className="rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          style={{
            background: 'var(--card-bg)',
            boxShadow: 'var(--card-shadow)',
            border: '1px solid var(--border-color)',
          }}
        >
          <div>
            <h2
              className="font-display text-xl sm:text-2xl font-semibold mb-1"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('title')}
            </h2>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {t('desc')}
            </p>
          </div>
          <div className="flex flex-col items-start gap-3">
            <Link
              href="/recorrido-kilometros"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition-all whitespace-nowrap"
              style={{
                color: 'var(--accent)',
                border: '1px solid var(--accent)',
              }}
            >
              <span>{t('cta')}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="group-hover:translate-x-1 transition-transform"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
            <a href={`/${locale}${mapPath}`} className="px-5 py-2 text-sm font-medium underline underline-offset-4" style={{ color: 'var(--accent)' }}>
              {mapTitle[locale]}
            </a>
          </div>
        </div>
        <div className="rounded-2xl p-6 sm:p-8 mt-6" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', boxShadow: 'var(--card-shadow)' }}>
          <h2 className="font-display text-xl sm:text-2xl font-semibold mb-2">{nearbyCopy[locale].title}</h2>
          <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>{nearbyCopy[locale].description}</p>
          <ul className="grid gap-x-6 gap-y-2 mb-4 sm:grid-cols-2 lg:grid-cols-3">
            {nearbyLinks.map(({ href, name }) => (
              <li key={href}>
                <a href={href} className="text-sm underline underline-offset-4" style={{ color: 'var(--accent)' }}>
                  {name}
                </a>
              </li>
            ))}
          </ul>
          <a href={nearbyPath(locale)} className="inline-block text-sm font-medium underline underline-offset-4" style={{ color: 'var(--accent)' }}>
            {nearbyCopy[locale].directory}
          </a>
        </div>
      </div>
    </section>
  );
}
