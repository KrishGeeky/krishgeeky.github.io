/**
 * The address the site is published at, without a trailing slash.
 * Link previews and search engines need it in full. Set NEXT_PUBLIC_SITE_URL to
 * choose it; on Vercel it is worked out from the project's production domain,
 * so nothing needs setting there. On a local build it is simply left out.
 */
const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? (fromVercel ? `https://${fromVercel}` : undefined))?.replace(/\/$/, '')

/**
 * The folder the site is served from, such as /Portfolio on GitHub Pages, and
 * empty when it sits at the root. Links made with next/link get it added for
 * them; a plain link to a file in public/ has to go through publicPath.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export const publicPath = (path: string) => `${basePath}${path}`
