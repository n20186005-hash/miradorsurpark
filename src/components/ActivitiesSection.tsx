import { useMessages, useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

const icons: ReactNode[] = [
  // paw print
  <svg key="dog" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 14.5c-2.4 0-4.2-1.7-4.2-4S9.6 7 12 7s4.2 1.3 4.2 3.5S14.4 14.5 12 14.5z" />
    <circle cx="5.6" cy="12.8" r="1.3" />
    <circle cx="8.9" cy="8.7" r="1.3" />
    <circle cx="15.1" cy="8.7" r="1.3" />
    <circle cx="18.4" cy="12.8" r="1.3" />
  </svg>,
  // bicycle
  <svg key="bike" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="5.5" cy="17.5" r="3.5" />
    <circle cx="18.5" cy="17.5" r="3.5" />
    <path d="M15 6h3l2 3M5.5 17.5L12 9h4M8.5 17.5L11 10M12 9l4 8.5M15.5 17.5H18" />
  </svg>,
  // picnic basket
  <svg key="picnic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 10h16M6 10l1-4h10l1 4M7 10l1.5 10h7L17 10M10 7v3M14 7v3" />
  </svg>,
];

export default function ActivitiesSection() {
  const t = useTranslations('activities');
  const messages = useMessages() as any;
  const items: { name: string; desc: string; tip: string }[] = messages?.activities?.items || [];

  return (
    <section id="activities" className="section-padding">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item, i) => (
            <div
              key={i}
              className="rounded-xl p-6 flex flex-col h-full"
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border-color)',
              }}
            >
              <div className="flex items-center gap-3 mb-3" style={{ color: 'var(--accent)' }}>
                <span
                  className="flex items-center justify-center w-10 h-10 rounded-full"
                  style={{ background: 'var(--tag-bg)' }}
                  aria-hidden="true"
                >
                  {icons[i % icons.length]}
                </span>
                <h3
                  className="font-display text-lg font-semibold leading-snug"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.name}
                </h3>
              </div>
              <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
                {item.desc}
              </p>
              <p
                className="mt-auto text-xs rounded-lg px-3 py-2 leading-relaxed"
                style={{
                  background: 'var(--bg-secondary)',
                  border: '1px dashed var(--border-color)',
                  color: 'var(--text-secondary)',
                }}
              >
                {item.tip}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
