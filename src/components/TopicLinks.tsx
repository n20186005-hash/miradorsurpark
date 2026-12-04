'use client';

import { useLocale, useTranslations } from 'next-intl';
import { nearbyPath } from '@/data/nearby-path';
import { nearbyCopy } from '@/data/nearby-copy';
import type { Locale } from '@/i18n/routing';
import { Link } from '@/i18n/routing';

export default function TopicLinks() {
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
            <a href={nearbyPath(locale)} className="inline-block mt-3 text-sm font-medium underline underline-offset-4" style={{ color: 'var(--accent)' }}>
              {nearbyCopy[locale].title}
            </a>
          </div>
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
        </div>
      </div>
    </section>
  );
}
