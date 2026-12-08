import { FileText, Mail } from 'lucide-react'
import Link from 'next/link'
import { hero, person } from '@/content/site'
import { look } from '@/lib/style'
import { Bug } from './bug-hunt/Bug'
import { Decode } from './hero/Decode'
import { RoleRotator } from './hero/RoleRotator'
import { TestRun } from './hero/TestRun'
import { GitHubIcon, LinkedInIcon } from './icons'

export function Hero() {
  const [first, ...rest] = person.name.split(' ')

  return (
    <section id="top" className="hero">
      <div className="wrap grid items-center gap-x-10 gap-y-16 lg:grid-cols-2">
        <div>
          <div className="hero-in" style={look({ delay: 100 })}>
            <RoleRotator roles={hero.roles} />
          </div>

          <h1 className="name mt-6" data-inspect="h1.name">
            {/* The letters decode on screen; this is the name as plain text. */}
            <span className="sr-only">{person.name}</span>
            <span className="name__line">
              <span className="name__text" style={look({ delay: 150 })}>
                <Decode text={first} delay={260} />
              </span>
            </span>{' '}
            {rest.length > 0 && (
              <span className="name__line">
                <span className="name__text" style={look({ delay: 260 })}>
                  <Decode text={rest.join(' ')} delay={420} />
                </span>
              </span>
            )}
          </h1>

          <p className="tagline hero-in mt-8" style={look({ delay: 500 })} data-inspect="p.tagline">
            {/* A JS string, so the entity stays as raw text while the bug is open. */}
            {hero.taglineStart}{' '}
            <Bug id="apos" className="tagline-end" broken={'can&apos;t.'} repaired={hero.taglineEnd} />
          </p>

          <p className="hero-in mt-4 max-w-[44ch] text-lg text-muted" style={look({ delay: 600 })} data-inspect="p.lede">
            {hero.lede}
          </p>

          <div className="hero-in mt-9 flex flex-wrap items-center gap-3" style={look({ delay: 700 })}>
            <a className="btn btn--primary" href="#contact" data-magnetic>
              <Mail size={18} aria-hidden="true" />
              Get in touch
            </a>
            <Link className="btn btn--ghost" href="/cv" data-magnetic>
              <FileText size={18} aria-hidden="true" />
              View my CV
            </Link>
            <span className="flex gap-2 sm:ml-2">
              <a
                className="icon-btn"
                href={person.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub (opens in a new tab)"
                data-magnetic
              >
                <GitHubIcon />
              </a>
              <a
                className="icon-btn"
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (opens in a new tab)"
                data-magnetic
              >
                <LinkedInIcon />
              </a>
            </span>
          </div>
        </div>

        <div className="hero-in" style={look({ delay: 450 })}>
          <TestRun />
        </div>
      </div>

      <a className="scroll-cue hero-in" href="#about" style={look({ delay: 1500 })}>
        Scroll
        <span className="scroll-cue__line" aria-hidden="true" />
      </a>
    </section>
  )
}
