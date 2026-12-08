import {
  GraduationCap,
  MessageCircleQuestion,
  MessageSquareWarning,
  Repeat,
  ScrollText,
  Target,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { education, principles } from '@/content/site'
import { look, type Tone } from '@/lib/style'
import { Section } from '../Section'

// One per entry in `principles`, in the same order.
const principleLook: { icon: LucideIcon; tone: Tone }[] = [
  { icon: Target, tone: 'violet' },
  { icon: ScrollText, tone: 'blue' },
  { icon: MessageCircleQuestion, tone: 'cyan' },
  { icon: MessageSquareWarning, tone: 'pink' },
  { icon: Zap, tone: 'amber' },
  { icon: Repeat, tone: 'green' },
]

export function Approach() {
  return (
    <Section id="approach" nav="skills" title="How I work." dim="Six habits I don’t skip.">
      {/* Rows, not cards: each habit is a line you can read straight across. */}
      <ul className="habits">
        {principles.map((principle, index) => {
          const { icon: Icon, tone } = principleLook[index % principleLook.length]
          return (
            <li key={principle.lead} className="habit" style={look({ tone })} data-reveal data-inspect="li.principle">
              <span className="tile" aria-hidden="true">
                <Icon size={22} />
              </span>
              <h3 className="habit__lead">{principle.lead}</h3>
              <p className="habit__body">{principle.body}</p>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" nav="skills" title="Education.">
      <ul className="grid gap-4 md:grid-cols-2">
        {education.map((entry, index) => (
          <li
            key={entry.degree}
            className="card flex gap-5"
            style={look({ delay: index * 90, tone: index === 0 ? 'violet' : 'cyan' })}
            data-reveal
            data-inspect="li.school"
          >
            <span className="tile" aria-hidden="true">
              <GraduationCap size={22} />
            </span>
            <div>
              <h3 className="card-title">{entry.degree}</h3>
              <p className="mt-1">{entry.field}</p>
              <p className="mt-2 text-[0.9375rem] text-muted">{entry.school}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
