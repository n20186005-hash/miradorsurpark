export function nearbyPath(locale: string, slug?: string) {
  return slug ? `/${locale}/nearby/${slug}` : `/${locale}/nearby`;
}
