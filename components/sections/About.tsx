import { Briefcase, Code2, Wallet } from 'lucide-react'
import { about } from '@/content/site'
import { look, vars } from '@/lib/style'
import { Bug } from '../bug-hunt/Bug'
import { Section } from '../Section'

export function About() {
  const [lead, ...more] = about.paragraphs
  const words = lead.split(' ')

  return (
    <Section id="about" title="About me." dim="A QA engineer who also writes the code.">
      <div className="grid gap-4 lg:grid-cols-6">
        <article className="card lg:col-span-4 lg:row-span-2" data-reveal data-inspect="article.card">
          {/* Each word brightens as the paragraph is scrolled through (see Effects). */}
          <p
            className="read font-display text-[clamp(1.375rem,2.4vw,1.875rem)] font-medium leading-snug tracking-tight"
            style={vars({ '--n': words.length })}
            data-read
          >
            {words.map((word, index) => (
              <span key={index} style={vars({ '--i': index })}>
                {word}
                {index < words.length - 1 ? ' ' : ''}
              </span>
            ))}
          </p>
          {more.map((paragraph) => (
            <p key={paragraph} className="mt-6 max-w-[62ch] text-lg text-muted">
              {paragraph}
            </p>
          ))}
        </article>

        <article
          className="card lg:col-span-2"
          style={look({ delay: 90, tone: 'cyan' })}
          data-reveal
          data-inspect="article.card"
        >
          <p>
            <Bug id="nan" className="stat" broken="NaN" repaired={String(about.platforms.count)} />
          </p>
          <p className="mt-2 font-display text-xl font-semibold">{about.platforms.label}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {about.platforms.names.map((name) => (
              <li key={name} className="chip">
                {name}
              </li>
            ))}
          </ul>
        </article>

        <article
          className="card lg:col-span-2"
          style={look({ delay: 180, tone: 'violet' })}
          data-reveal
          data-inspect="article.card"
        >
          <span className="tile" aria-hidden="true">
            <Briefcase size={22} />
          </span>
          <h3 className="card-title mt-5">{about.currentRole.title}</h3>
          <p className="mt-1 text-muted">at {about.currentRole.company}</p>
        </article>

        <article
          className="card lg:col-span-3"
          style={look({ delay: 90, tone: 'green' })}
          data-reveal
          data-inspect="article.card"
        >
          <span className="tile" aria-hidden="true">
            <Wallet size={22} />
          </span>
          <h3 className="card-title mt-5">{about.owns.title}</h3>
          <p className="mt-1 text-muted">{about.owns.detail}</p>
        </article>

        <article
          className="card lg:col-span-3"
          style={look({ delay: 180, tone: 'blue' })}
          data-reveal
          data-inspect="article.card"
        >
          <span className="tile" aria-hidden="true">
            <Code2 size={22} />
          </span>
          <h3 className="card-title mt-5">Builds with</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {about.buildsWith.map((name) => (
              <li key={name} className="chip">
                {name}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </Section>
  )
}
