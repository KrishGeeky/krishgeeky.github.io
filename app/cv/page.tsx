import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Download } from 'lucide-react'
import { cv, education, person, releases, skillGroups } from '@/content/site'
import { siteUrl } from '@/lib/site'
import styles from './cv.module.css'

export const metadata: Metadata = {
  title: `${person.name}, CV`,
  description: cv.summary,
  ...(siteUrl ? { alternates: { canonical: '/cv' } } : {}),
}

/** Shows a link without its https:// so it reads cleanly on paper. */
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

/**
 * The CV: the same content as the site, laid out as one printable sheet.
 * It is plain text in a single column, so the systems that scan CVs can read it.
 */
export default function CvPage() {
  return (
    <div className={styles.screen}>
      <nav className={styles.bar} aria-label="CV actions">
        <Link className="btn btn--ghost" href="/">
          <ArrowLeft size={18} aria-hidden="true" />
          Back to the site
        </Link>
        <a className="btn btn--primary" href={cv.file} download>
          <Download size={18} aria-hidden="true" />
          Download PDF
        </a>
      </nav>

      <main className={styles.sheet}>
        <header className={styles.head}>
          <h1 className={styles.name}>{person.name}</h1>
          <p className={styles.role}>{person.role}</p>
          <ul className={styles.contact}>
            <li>
              <a href={`mailto:${person.email}`}>{person.email}</a>
            </li>
            <li>
              <a href={person.linkedin}>{bare(person.linkedin)}</a>
            </li>
            <li>
              <a href={person.github}>{bare(person.github)}</a>
            </li>
          </ul>
        </header>

        <section className={styles.block} aria-labelledby="cv-summary">
          <h2 id="cv-summary">Summary</h2>
          <p>{cv.summary}</p>
        </section>

        <section className={styles.block} aria-labelledby="cv-experience">
          <h2 id="cv-experience">Experience</h2>
          {releases.map((release) => (
            <article key={release.version} className={styles.job}>
              <header className={styles.jobHead}>
                <h3>
                  {release.role}, <span className={styles.company}>{release.company}</span>
                </h3>
                <p className={styles.when}>{release.period}</p>
              </header>
              {release.terms && <p className={styles.terms}>{release.terms}</p>}
              <ul>
                {release.changes.map((change) => (
                  <li key={change}>{change}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className={styles.block} aria-labelledby="cv-skills">
          <h2 id="cv-skills">Skills</h2>
          <dl className={styles.skills}>
            {skillGroups.map((group) => (
              <div key={group.name}>
                <dt>{group.name}</dt>
                <dd>{group.skills.map((skill) => skill.name).join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.block} aria-labelledby="cv-education">
          <h2 id="cv-education">Education</h2>
          {education.map((item) => (
            <p key={item.degree} className={styles.school}>
              <strong>
                {item.degree}, {item.field}
              </strong>
              <br />
              {item.school}
            </p>
          ))}
        </section>
      </main>
    </div>
  )
}
