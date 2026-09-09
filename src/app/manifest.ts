import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Mirador Del Sur Joaquín Balaguer Park (Mirador Sur)',
    short_name: 'Mirador Sur',
    description:
      'Guía del Mirador Del Sur Joaquín Balaguer Park (Mirador Sur) en Santo Domingo, República Dominicana: ubicación, consejos y cómo llegar.',
    start_url: '/es',
    scope: '/',
    display: 'standalone',
    background_color: '#f5f2ec',
    theme_color: '#3a7a8d',
    lang: 'es',
    categories: ['travel', 'lifestyle'],
    icons: [
      { src: '/icons/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
