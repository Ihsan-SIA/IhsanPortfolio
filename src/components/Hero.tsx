import { PROFILE } from '../data/content'
import { Icon } from './ui'

export function Hero() {
  return (
    <section id="top" className="relative grid min-h-[100dvh] bg-surface pt-[4.25rem] md:grid-cols-2">
      <div className="flex items-center px-6 py-16 sm:px-10 md:py-0 md:pl-[max(2.5rem,calc((100vw-72rem)/2+2.5rem))] md:pr-12">
        <div className="max-w-xl">
          <p className="eyebrow animate-rise">Hello</p>
          <h1 className="mt-3 animate-rise text-[2.4rem] leading-[1.12] sm:text-5xl lg:text-[3.4rem]" style={{ animationDelay: '.08s' }}>
            I build the systems that makes organizations beat their competitors.
          </h1>
          <p className="mt-6 animate-rise text-lg leading-relaxed text-mute" style={{ animationDelay: '.16s' }}>
            I’m <span className="font-medium text-ink">Ihsan-Ahmad Sodeko</span>, a full-stack software engineer focused on backend engineering and enterprise applications. C#/.NET is my strongest ground; My job is simple, I design the architecture, the data model and the business logic, all exceptionally well, then ship it.
          </p>
          <div className="mt-10 flex animate-rise flex-wrap gap-3" style={{ animationDelay: '.24s' }}>
            <a href="#projects" className="btn-primary">View Projects</a>
            <a href="#contact" className="btn-ghost">Get in touch</a>
            <a href={PROFILE.cv} target="_blank" rel="noopener noreferrer" className="btn-ghost"><Icon.external /> View CV</a>
          </div>
        </div>
      </div>

      <div className="theme-dark relative min-h-[70vw] bg-bg md:min-h-0">
        <img src="/images/ihsan.webp" width={900} height={1350} alt="Portrait of Ihsan-Ahmad Sodeko" fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[50%_18%]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
        <ul className="absolute bottom-24 right-5 flex flex-col gap-5 text-white sm:right-8 md:bottom-1/3" aria-label="Social links">
          <li><a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="block opacity-90 transition hover:text-accent hover:opacity-100"><Icon.github /></a></li>
          <li><a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="block opacity-90 transition hover:text-accent hover:opacity-100"><Icon.linkedin /></a></li>
          <li><a href={`mailto:${PROFILE.email}`} aria-label="Email" className="block opacity-90 transition hover:text-accent hover:opacity-100"><Icon.mail /></a></li>
        </ul>
        <a href="#about" aria-label="Scroll to About" className="absolute bottom-8 right-5 grid h-14 w-14 place-items-center rounded-full border-2 border-white text-white transition hover:bg-white hover:text-black sm:right-8">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 8h16l-8 10z" /></svg>
        </a>
      </div>
    </section>
  )
}
