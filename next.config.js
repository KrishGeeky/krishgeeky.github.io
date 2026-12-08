// GitHub Pages serves the site from a folder named after the repository, so
// that build is told the folder here. Everywhere else the site sits at the root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site is a single static page, so it is exported as plain HTML.
  // Nothing runs on a server, which keeps it cheap to host anywhere.
  output: 'export',
  reactStrictMode: true,
  ...(basePath ? { basePath } : {}),
}

module.exports = nextConfig
