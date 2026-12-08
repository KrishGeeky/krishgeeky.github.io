import { BugHuntProvider } from '@/components/bug-hunt/BugHunt'
import { Inspector } from '@/components/bug-hunt/Inspector'
import { Toasts } from '@/components/bug-hunt/Toasts'
import { CommandPalette } from '@/components/CommandPalette'
import { Footer } from '@/components/Footer'
import { Aurora } from '@/components/fx/Aurora'
import { Effects } from '@/components/fx/Effects'
import { Hero } from '@/components/Hero'
import { Marquee } from '@/components/Marquee'
import { Nav } from '@/components/Nav'
import { About } from '@/components/sections/About'
import { AiUses } from '@/components/sections/AiUses'
import { Approach, Education } from '@/components/sections/Approach'
import { Contact } from '@/components/sections/Contact'
import { Hunt } from '@/components/sections/Hunt'
import { Report } from '@/components/sections/Report'
import { Skills } from '@/components/sections/Skills'
import { Testing } from '@/components/sections/Testing'
import { Work } from '@/components/sections/Work'
import { about, hero, person, skillGroups } from '@/content/site'
import { siteUrl } from '@/lib/site'

/** Tells search engines who this page is about, in the format they read. */
const profile = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: person.name,
  jobTitle: person.role,
  description: hero.lede,
  ...(siteUrl ? { url: siteUrl } : {}),
  sameAs: [person.github, person.linkedin],
  worksFor: { '@type': 'Organization', name: about.currentRole.company },
  knowsAbout: skillGroups.flatMap((group) => group.skills.map((skill) => skill.name)),
}

export default function Home() {
  return (
    <BugHuntProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, '\\u003c') }} />
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-cyan focus:px-5 focus:py-3 focus:font-semibold focus:text-[#060814]"
      >
        Skip to content
      </a>
      <Aurora />
      <Effects />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Testing />
        <Report />
        <AiUses />
        <Skills />
        <Approach />
        <Education />
        <Hunt />
        <Contact />
      </main>
      <Footer />
      <Inspector />
      <Toasts />
      <CommandPalette />
    </BugHuntProvider>
  )
}
