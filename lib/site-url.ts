/**
 * Production canonical origin comes from SITE_URL (read at build/render time).
 * localhost is only ever used in `next dev`. In a production build without
 * SITE_URL there is no canonical origin, so canonicals are omitted and the
 * sitemap/RSS are not generated rather than shipping localhost URLs.
 */
export function getSiteUrl(): string | undefined {
  const raw = process.env.SITE_URL?.trim();
  if (raw) return raw.replace(/\/+$/, "");
  if (process.env.NODE_ENV !== "production") {
    return `http://localhost:${process.env.PORT ?? 3000}`;
  }
  return undefined;
}

export function absoluteUrl(path: string): string | undefined {
  const base = getSiteUrl();
  return base ? `${base}${path}` : undefined;
}

/**
 * Social preview image. Only referenced when a real origin is known, so a
 * production build without SITE_URL never emits a localhost image URL.
 */
export function ogImages(key?: string): string[] | undefined {
  return getSiteUrl() ? [key ? `/og/${key}` : "/og.png"] : undefined;
}
