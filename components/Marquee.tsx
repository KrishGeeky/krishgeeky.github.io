import { Sparkle } from 'lucide-react'
import { skillGroups } from '@/content/site'

const words = skillGroups.flatMap((group) => group.skills.map((skill) => skill.name))
const half = Math.ceil(words.length / 2)
const rows = [words.slice(0, half), words.slice(half)]

/**
 * Two bands of skills drifting past under the hero, in opposite directions.
 * They are decoration: the Skills section lists the same things properly, so
 * screen readers skip these.
 */
export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      {rows.map((row, index) => (
        <div key={index} className={index === 0 ? 'marquee__track' : 'marquee__track marquee__track--back'}>
          {[0, 1].map((copy) => (
            <ul key={copy} className="marquee__group">
              {row.map((word) => (
                <li key={word}>
                  {word}
                  <Sparkle size={16} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </div>
  )
}
