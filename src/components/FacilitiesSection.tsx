import { useMessages, useTranslations } from 'next-intl';

const BADGES = ['WC', 'P', 'F', 'H', 'S', 'G', 'A', 'M'];

export default function FacilitiesSection() {
  const t = useTranslations('facilities');
  const messages = useMessages() as any;
  const items: { name: string; desc: string }[] = messages?.facilities?.items || [];

  return (
    <section id="facilities" className="section-padding">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-6">
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold mb-3"
            style={{ color: 'var(--text-primary)' }}
          >
            {t('title')}
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            {t('subtitle')}
          </p>
        </div>
        <div className="w-12 h-0.5 mb-10 mx-auto" style={{ background: 'var(--accent)' }} />

        <p
          className="text-base leading-relaxed mb-8 max-w-4xl mx-auto text-center"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t('intro')}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, i) => (
            <div
              key={i}
              className="rounded-xl p-5 h-full"
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border-color)',
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span
                  className="flex items-center justify-center w-9 h-9 rounded-full text-xs font-bold"
                  style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)' }}
                  aria-hidden="true"
                >
                  {BADGES[i % BADGES.length]}
                </span>
                <h3
                  className="font-display text-base font-semibold leading-snug"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.name}
                </h3>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <p
          className="text-xs mt-8 text-center"
          style={{ color: 'var(--text-muted)' }}
        >
          {t('neutralNote')}
        </p>
      </div>
    </section>
  );
}
