'use client';

import { useTranslations } from 'next-intl';

export default function BasicInfo() {
  const t = useTranslations('basicInfo');
  const tHero = useTranslations('hero');

  return (
    <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <InfoCard title={t('officialName')} value={t('officialNameValue')} />
          <InfoCard title={t('type')} value={t('typeValue')} />
          <InfoCard title={t('petFriendly')} value={t('petFriendlyValue')} />
          <InfoCard title={t('tickets')} value={t('ticketsValue')} />
          <InfoCard title={t('country')} value={t('countryValue')} />
          <InfoCard title={t('city')} value={t('cityValue')} />
          <InfoCard title={t('plusCode')} value={t('plusCodeValue')} />
          <InfoCard title={t('googleRating')} value={`${tHero('rating')}/5 (${tHero('reviewCount')})`} />
          <InfoCard title={t('phone')} value={t('phoneValue')} />
          <div className="md:col-span-3">
            <InfoCard title={t('address')} value={t('addressValue')} />
          </div>
        </div>

        <div
          className="mt-6 rounded-xl p-5 flex items-start gap-4"
          style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--accent)' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" className="flex-shrink-0 mt-0.5" aria-hidden="true">
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M14 3v18M8 7v10M12 5v14M18 6v12M4 9v6" />
          </svg>
          <div>
            <p className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
              {t('trailLength')}
            </p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              {t('trailLengthValue')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ title, value }: { title: string; value: string }) {
  return (
    <div
      className="rounded-xl p-5"
      style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
    >
      <p className="text-sm mb-1" style={{ color: 'var(--text-muted)' }}>{title}</p>
      <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{value}</p>
    </div>
  );
}
