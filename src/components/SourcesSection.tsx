import { useTranslations } from 'next-intl';

export default function SourcesSection() {
  const t = useTranslations('sources');
  const ft = useTranslations('footer');

  const officialLinksObj = ft.raw('officialLinks') as Record<string, { name: string; url: string }>;
  const officialLinks = Object.values(officialLinksObj);

  return (
    <section id="sources" className="section-padding">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-6">
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold mb-3"
            style={{ color: 'var(--text-primary)' }}
          >
            {t('title')}
          </h2>
        </div>
        <div className="w-12 h-0.5 mb-10 mx-auto" style={{ background: 'var(--accent)' }} />

        <p
          className="text-base leading-relaxed mb-8"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t('intro')}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
          {officialLinks.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl px-5 py-4 text-sm font-medium transition-colors hover:opacity-80"
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border-color)',
                color: 'var(--accent)',
              }}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div
          className="rounded-xl p-5"
          style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
        >
          <p className="text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>{t('lastUpdatedLabel')} </strong>
            {t('lastUpdated')}
          </p>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>{t('photoCreditTitle')} </strong>
            {t('photoCredit')}
          </p>
        </div>
      </div>
    </section>
  );
}
