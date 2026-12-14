/**
 * Canonical site URL used for metadata, sitemap and robots.
 *
 * Priority: explicit NEXT_PUBLIC_SITE_URL (recommended on Vercel), then the
 * Vercel-provided deployment URL, then localhost for local builds.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, '');

  const vercelUrl = process.env.VERCEL_URL;
  if (vercelUrl) return `https://${vercelUrl}`;

  return 'http://localhost:3000';
}

export const SITE_ROUTES = [
  '/',
  '/menu',
  '/ta-creation',
  '/notre-univers',
  '/nous-trouver',
] as const;
