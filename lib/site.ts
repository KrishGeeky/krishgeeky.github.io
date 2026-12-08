/**
 * The address the site is published at, without a trailing slash.
 * Link previews and search engines need it in full. Set NEXT_PUBLIC_SITE_URL to
 * choose it; on Vercel it is worked out from the project's production domain,
 * so nothing needs setting there. On a local build it is simply left out.
 */
const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? (fromVercel ? `https://${fromVercel}` : undefined))?.replace(/\/$/, '')
