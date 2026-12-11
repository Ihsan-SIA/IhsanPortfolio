import { EXPERIENCE, LEADERSHIP, RECOGNITION, SKILLS } from '../data/content'
import { TECH } from '../data/tech'
import { Section, SectionHeading, TechIcon } from './ui'

export function Experience() {
  return (
    <Section id="experience" className="bg-surface">
      <SectionHeading num="02" title="Experience." />

      <ol className="border-t border-line">
        {EXPERIENCE.map((r) => (
          <li key={r.org + r.period} className="reveal grid gap-4 border-b border-line py-10 md:grid-cols-[15rem_1fr] md:gap-12">
            <div>
              <p className="eyebrow">{r.kind}</p>
              <p className="mt-2 text-mute">{r.period}</p>
            </div>
            <div>
              <h3 className="text-2xl sm:text-3xl">{r.title}</h3>
              <p className="mt-1 text-accent">{r.org}</p>
              <ul className="mt-5 space-y-3 text-mute">
                {r.points.map((p) => <li key={p} className="flex gap-3"><span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-accent" />{p}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-20 grid gap-14 lg:grid-cols-[1fr_1fr_1.5fr]">
        <div className="reveal">
          <h3 className="bar-heading">Leadership</h3>
          <ul className="mt-6 space-y-5">
            {LEADERSHIP.map((r) => (
              <li key={r.org + r.title}>
                <p>{r.title}</p>
                <p className="text-sm text-mute">{r.org}</p>
                <p className="text-sm text-mute">{r.period}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal">
          <h3 className="bar-heading">Awards</h3>
          <ul className="mt-6 space-y-4 text-mute">{RECOGNITION.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
        <div className="reveal">
          <h3 className="bar-heading">Skills</h3>
          <div className="mt-6 space-y-6">
            {SKILLS.map((g) => (
              <div key={g.group}>
                <p>{g.group}</p>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm text-mute">
                  {g.items.map((i) => <li key={i} className="flex items-center gap-1.5"><TechIcon id={i} size={15} />{TECH[i].label}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
