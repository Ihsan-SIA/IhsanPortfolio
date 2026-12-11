import { PROFILE } from '../data/content'
import { Icon, SectionHeading } from './ui'

export function Contact() {
  return (
    <section id="contact" className="theme-dark bg-bg py-24 text-ink sm:py-32">
      <div className="container-x">
        <SectionHeading num="04" title="Get In Touch." light />
        <div className="reveal grid gap-14 md:grid-cols-2">
          <p className="max-w-lg text-xl leading-[1.9] text-mute">
            I’m passionate about building scalable software solutions and continuously improving my craft. Whether it’s backend engineering, database optimisation, or full-stack collaboration, I’m always open to impactful projects and meaningful conversations. Let’s connect.
          </p>
          <div className="grid gap-10 sm:grid-cols-[0.6fr_1.4fr]">
            <div>
              <h3 className="text-2xl">Follow Me</h3>
              <ul className="mt-5 space-y-3 text-lg text-mute">
                <li><a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="transition hover:text-ink">GitHub</a></li>
                <li><a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="transition hover:text-ink">LinkedIn</a></li>
                <li><a href={PROFILE.site} target="_blank" rel="noopener noreferrer" className="transition hover:text-ink">Portfolio</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl">Contact Me</h3>
              <ul className="mt-5 space-y-3 text-lg text-mute">
                <li><a href={`mailto:${PROFILE.email}`} className="transition hover:text-ink [overflow-wrap:anywhere]">{PROFILE.email}</a></li>
                <li>{PROFILE.location}</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="reveal mt-16 grid gap-4 md:grid-cols-2">
          <a href={`mailto:${PROFILE.email}`} className="btn-accent"><Icon.mail /> Message me</a>
          <a href={PROFILE.cv} target="_blank" rel="noopener noreferrer" className="btn-ghost"><Icon.external /> View CV</a>
        </div>
      </div>
    </section>
  )
}
