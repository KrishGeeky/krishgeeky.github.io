import { ArrowUpRight, Bug as BugIcon, Database, ListChecks, Sparkles, Wrench, type LucideIcon } from 'lucide-react'
import { aiUses, person } from '@/content/site'
import { look, type Tone } from '@/lib/style'
import { Section } from '../Section'

// One per entry in `aiUses`, in the same order.
const useLook: { icon: LucideIcon; tone: Tone }[] = [
  { icon: ListChecks, tone: 'cyan' },
  { icon: Database, tone: 'blue' },
  { icon: BugIcon, tone: 'pink' },
  { icon: Wrench, tone: 'amber' },
]

export function AiUses() {
  return (
    <Section id="ai" nav="testing" title="How I use AI." dim="It’s part of how I test and build, every day.">
      <div className="grid gap-4 lg:grid-cols-3">
        <div data-reveal>
          <div className="ring h-full">
            <div className="relative flex h-full flex-col overflow-hidden bg-[#090b15] p-[clamp(1.375rem,2.4vw,2rem)]" data-inspect="div.feature">
              <div className="cta__glow" aria-hidden="true" />
              <span className="tile tile--lg relative" aria-hidden="true">
                <Sparkles size={28} />
              </span>
              <p className="relative mt-6 font-display text-[clamp(1.5rem,2.4vw,1.875rem)] font-semibold leading-tight tracking-tight">
                It gets me to higher-quality results, faster.
              </p>
              <p className="relative mt-auto pt-8">
                <a className="text-link" href={person.linkedin} target="_blank" rel="noopener noreferrer">
                  I write about AI in testing on LinkedIn
                  <ArrowUpRight size={18} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          {aiUses.map((use, index) => {
            const { icon: Icon, tone } = useLook[index % useLook.length]
            return (
              <article
                key={use.title}
                className="card"
                style={look({ delay: 90 + index * 80, tone })}
                data-reveal
                data-inspect="article.use"
              >
                <span className="tile" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <h3 className="card-title mt-5">{use.title}</h3>
                <p className="mt-2 text-muted">{use.body}</p>
              </article>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
