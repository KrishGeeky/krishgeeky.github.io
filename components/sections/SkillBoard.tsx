'use client'

import { Layers, Server, ShieldCheck, Wrench, type LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { skillGroups, type Level } from '@/content/site'
import { look, type Tone } from '@/lib/style'
import { Bug } from '../bug-hunt/Bug'

/** The label that gets knocked out of place while its bug is planted. */
const OVERLAPPING = 'WebView debugging'

type Filter = 'all' | Level

// Written out in full so Tailwind can see both class names in the source.
const chipClass: Record<Level, string> = {
  expert: 'chip chip--expert',
  proficient: 'chip chip--proficient',
}

const groupLook: Record<string, { icon: LucideIcon; tone: Tone }> = {
  'QA and testing': { icon: ShieldCheck, tone: 'green' },
  Frontend: { icon: Layers, tone: 'violet' },
  Backend: { icon: Server, tone: 'blue' },
  Tools: { icon: Wrench, tone: 'cyan' },
}

const allSkills = skillGroups.flatMap((group) => group.skills)
const countOf = (level: Level) => allSkills.filter((skill) => skill.level === level).length

const filters: { id: Filter; label: string; count: number }[] = [
  { id: 'all', label: 'All', count: allSkills.length },
  { id: 'expert', label: 'Expert', count: countOf('expert') },
  { id: 'proficient', label: 'Proficient', count: countOf('proficient') },
]

/**
 * The skills, with a switch that picks a level and fades the rest. The switch
 * doubles as the key to the dots on each label.
 */
export function SkillBoard() {
  const [filter, setFilter] = useState<Filter>('all')

  return (
    <>
      <div className="seg" role="group" aria-label="Show skills by level" data-reveal>
        {filters.map((option) => (
          <button
            key={option.id}
            type="button"
            className={option.id === 'all' ? 'seg__btn' : `seg__btn chip--${option.id}`}
            aria-pressed={filter === option.id}
            onClick={() => setFilter(option.id)}
          >
            {option.id !== 'all' && <span className="chip__dot" aria-hidden="true" />}
            {option.label}
            <span className="seg__count">{option.count}</span>
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {skillGroups.map((group, index) => {
          const { icon: Icon, tone } = groupLook[group.name] ?? { icon: Wrench, tone: 'violet' as Tone }
          return (
            <article
              key={group.name}
              className="card"
              style={look({ delay: (index % 2) * 90, tone })}
              data-reveal
              data-inspect="article.skill-group"
            >
              <div className="flex items-center gap-4">
                <span className="tile" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <h3 className="card-title">{group.name}</h3>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const dim = filter !== 'all' && skill.level !== filter ? '' : undefined
                  const label = (
                    <>
                      <span className="chip__dot" aria-hidden="true" />
                      {skill.name}
                      <span className="sr-only">, {skill.level}</span>
                    </>
                  )
                  return skill.name === OVERLAPPING ? (
                    <li key={skill.name} data-dim={dim}>
                      <Bug id="overlap" className={chipClass[skill.level]} broken={label} repaired={label} />
                    </li>
                  ) : (
                    <li key={skill.name} className={chipClass[skill.level]} data-dim={dim} data-inspect="li.skill">
                      {label}
                    </li>
                  )
                })}
              </ul>
            </article>
          )
        })}
      </div>
    </>
  )
}
