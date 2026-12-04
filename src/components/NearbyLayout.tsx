import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

export const nearbyHeading = 'font-display text-2xl sm:text-3xl font-semibold mb-4';
export const nearbyLink = 'underline underline-offset-4';
export const nearbyLinkStyle = { color: 'var(--accent)' };
export const nearbyCardStyle = { background: 'var(--card-bg)', border: '1px solid var(--border-color)' };

export default function NearbyLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header solid />
      <main className="section-padding pt-32 sm:pt-36">
        <div className="max-w-5xl mx-auto px-4 space-y-10">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
