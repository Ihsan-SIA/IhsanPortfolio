import { TESTIMONIALS } from '../data/content'
import { Section } from './ui'

export function Testimonials() {
  return (
    <Section id="testimonials" className="bg-surface">
      <h2 className="reveal mx-auto max-w-3xl text-center text-4xl leading-tight sm:text-5xl">Hear it from My Colleagues &amp; Mentors</h2>
      <ul className="mt-16 grid gap-x-14 gap-y-14 md:grid-cols-2">
        {TESTIMONIALS.map((t) => (
          <li key={t.name} className="reveal">
            <figure>
              <figcaption className="flex items-center gap-4">
                <img src={t.avatar} alt="" width={56} height={56} loading="lazy" className="h-14 w-14 rounded-full object-cover" />
                <div><p className="text-lg">{t.name}</p><p className="text-sm text-mute">{t.role}</p></div>
              </figcaption>
              <blockquote className="mt-6 border-l-[3px] border-accent pl-6 text-lg leading-[1.85]">“{t.quote}”</blockquote>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  )
}
