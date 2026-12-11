import { ABOUT_FOCUS, ABOUT_PARAGRAPHS, EDUCATION, HOBBIES } from '../data/content'
import { Section, SectionHeading } from './ui'

export function About() {
  return (
    <Section id="about">
      <SectionHeading num="01" title="About Me." />
      <div className="reveal max-w-4xl space-y-6 text-xl leading-[1.9] sm:text-[1.35rem]">
        {ABOUT_PARAGRAPHS.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
      </div>

      <dl className="reveal mt-20 grid gap-x-12 gap-y-10 border-t border-line pt-14 sm:grid-cols-2 lg:grid-cols-4">
        {ABOUT_FOCUS.map((f) => (
          <div key={f.title}>
            <dt className="font-display text-xl">{f.title}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-mute">{f.body}</dd>
          </div>
        ))}
      </dl>

      <div className="reveal mt-16 grid gap-12 border-t border-line pt-14 md:grid-cols-2">
        <div>
          <h3 className="bar-heading">Education</h3>
          <p className="mt-5 text-lg">{EDUCATION.degree}</p>
          <p className="text-mute">{EDUCATION.school}</p>
          <p className="mt-1 text-sm font-semibold text-accent">{EDUCATION.grade}</p>
          <ul className="mt-4 space-y-1 text-sm text-mute">{EDUCATION.also.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
        <div>
          <h3 className="bar-heading">Outside Work</h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {HOBBIES.map((h) => <li key={h} className="border border-line px-3.5 py-1.5 text-sm">{h}</li>)}
          </ul>
        </div>
      </div>
    </Section>
  )
}
