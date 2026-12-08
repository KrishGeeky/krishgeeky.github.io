import { ArrowUpRight, Download } from 'lucide-react'
import { cv, person } from '@/content/site'
import { GitHubIcon, LinkedInIcon } from '../icons'
import { CopyEmail } from './CopyEmail'

export function Contact() {
  return (
    <section id="contact" data-nav="contact" aria-labelledby="contact-title" className="section">
      <div className="wrap">
        <div data-reveal>
          <div className="ring">
            <div className="cta" data-inspect="div.cta">
              <div className="cta__glow" aria-hidden="true" />

              <h2 id="contact-title" className="cta__title">
                Got something that needs breaking?
              </h2>
              <p className="relative mx-auto mt-5 max-w-[40ch] text-lg text-muted">
                Tell me what you’re shipping and where it hurts.
              </p>

              <p className="mt-8">
                <a href={`mailto:${person.email}`} className="cta__email">
                  {person.email}
                </a>
              </p>

              <div className="relative mt-8 flex flex-wrap justify-center gap-3">
                <CopyEmail email={person.email} />
                <a className="btn btn--ghost" href={cv.file} download>
                  <Download size={18} aria-hidden="true" />
                  Download CV
                </a>
                <a className="btn btn--ghost" href={person.github} target="_blank" rel="noopener noreferrer">
                  <GitHubIcon size={18} />
                  GitHub
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <a className="btn btn--ghost" href={person.linkedin} target="_blank" rel="noopener noreferrer">
                  <LinkedInIcon size={18} />
                  LinkedIn
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
