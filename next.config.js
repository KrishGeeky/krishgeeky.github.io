/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site is a single static page, so it is exported as plain HTML.
  // Nothing runs on a server, which keeps it cheap to host anywhere.
  output: 'export',
  reactStrictMode: true,
}

module.exports = nextConfig
