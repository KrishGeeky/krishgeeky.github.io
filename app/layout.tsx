import type { Metadata, Viewport } from 'next'
import { DM_Sans, JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import { InlineScript } from '@/components/InlineScript'
import { person } from '@/content/site'
import { siteUrl } from '@/lib/site'
import './globals.css'

const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const body = DM_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

const title = 'Sai Krishna, software engineer and Quality Assurance Engineer'
const description =
  'Software engineer who has led QA across Android, iOS and web, and builds with React and Node. I break software so your users can’t.'

// Icons and the link preview pictures are the image files next to this one.
// Their addresses already carry the folder the site is served from, so the base
// is only the domain, and the page's own address is given in full.
export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(new URL(siteUrl).origin), alternates: { canonical: `${siteUrl}/` } } : {}),
  title,
  description,
  authors: [{ name: person.name }],
  creator: person.name,
  openGraph: { title, description, type: 'profile', siteName: person.name, locale: 'en_GB' },
  twitter: { card: 'summary_large_image', title, description },
}

export const viewport: Viewport = {
  themeColor: '#05060b',
  colorScheme: 'dark',
}

/**
 * Runs before the first paint and marks the page as having JavaScript.
 * Scroll-reveal styles only hide things once that mark is there, so without
 * JavaScript every section is simply visible. If the app then fails to start,
 * the mark is taken away again after a few seconds and everything shows.
 */
const markJs = `document.documentElement.dataset.js='';window.__revealFallback=setTimeout(function(){delete document.documentElement.dataset.js},4000)`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <InlineScript html={markJs} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  )
}
