import { useMemo, useState } from 'react'
import { CATEGORIES, PROJECTS, type Category, type Project } from '../data/content'
import { TECH } from '../data/tech'
import { Icon, Section, SectionHeading, TechIcon } from './ui'
import { ProjectModal } from './ProjectModal'
import { SystemMap } from './SystemMap'

function Flagship() {
  const p = PROJECTS.find((x) => x.tier === 'flagship')!
  return (
    <article className="theme-dark reveal relative overflow-hidden bg-bg text-ink">
      <div className="grid gap-12 p-8 sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:p-16">
        <div>
          <p className="eyebrow">Flagship project</p>
          <h3 className="mt-4 text-4xl leading-[1.08] sm:text-5xl">{p.title}</h3>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">{p.summary}</p>
          <ul className="mt-8 space-y-3 text-mute">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-3"><span aria-hidden="true" className="mt-3 h-px w-4 shrink-0 bg-accent" />{h}</li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-mute">
            {p.tech.slice(0, 8).map((t) => <span key={t}>{TECH[t].label}</span>)}
          </div>
          <a href="#/case-study/enterprise-platform" className="btn-accent mt-10">Read the case study <Icon.arrow /></a>
        </div>
        <div className="self-center"><SystemMap /></div>
      </div>
    </article>
  )
}

function Card({ p, onOpen }: { p: Project; onOpen: (p: Project) => void }) {
  const cover = p.images?.[0]
  return (
    <li className="reveal">
      <button onClick={() => onOpen(p)} aria-haspopup="dialog" className="group block h-full w-full text-left">
        <div className={`relative overflow-hidden border border-line bg-surface ${cover ? 'aspect-[16/10]' : 'aspect-[16/7]'}`}>
          {cover ? (
            <img src={cover.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]" />
          ) : (
            <div className="flex h-full flex-col justify-between p-6">
              <span className="font-display text-6xl leading-none text-ink/10 sm:text-7xl">{p.title.split(/[\s/]+/).filter((w) => /^[A-Za-z]/.test(w) && w !== '&').slice(0, 2).map((w) => w[0]).join('')}</span>
              <span className="flex items-center gap-4 text-mute">{p.tech.length ? p.tech.slice(0, 5).map((t) => <TechIcon key={t} id={t} size={20} />) : <span className="text-sm">{p.category}</span>}</span>
            </div>
          )}
          <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" aria-hidden="true" />
        </div>
        <div className="mt-5 flex items-baseline justify-between gap-4">
          <h3 className="text-2xl leading-snug transition group-hover:text-accent">{p.title}</h3>
          {p.year && <span className="shrink-0 text-sm text-mute">{p.year}</span>}
        </div>
        <p className="mt-1 text-sm font-medium text-accent">{p.role}</p>
        <p className="mt-3 line-clamp-3 text-mute">{p.summary}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em]">View details <Icon.arrow className="transition group-hover:translate-x-1" /></span>
      </button>
    </li>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<'All' | Category>('All')
  const [open, setOpen] = useState<Project | null>(null)

  const others = useMemo(() => PROJECTS.filter((p) => p.tier !== 'flagship' && (filter === 'All' || p.category === filter)), [filter])
  const majors = others.filter((p) => p.tier === 'major')
  const supporting = others.filter((p) => p.tier === 'supporting')
  const showFlagship = filter === 'All' || filter === 'Enterprise'

  return (
    <Section id="projects">
      <SectionHeading num="03" title="Selected Works." />

      <div role="group" aria-label="Filter projects by category" className="reveal -mt-6 mb-12 flex flex-wrap gap-x-8 gap-y-3 border-b border-line">
        {CATEGORIES.map((c) => (
          <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c}
            className={`-mb-px border-b-2 pb-3 text-sm transition ${filter === c ? 'border-accent text-ink' : 'border-transparent text-mute hover:text-ink'}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="space-y-20">
        {showFlagship && <Flagship />}
        {majors.length > 0 && <ul className="grid gap-x-10 gap-y-16 md:grid-cols-2">{majors.map((p) => <Card key={p.id} p={p} onOpen={setOpen} />)}</ul>}
        {supporting.length > 0 && (
          <div>
            <h3 className="bar-heading reveal mb-8">Frontend and UI studies</h3>
            <ul className="grid gap-x-10 gap-y-14 md:grid-cols-3">{supporting.map((p) => <Card key={p.id} p={p} onOpen={setOpen} />)}</ul>
          </div>
        )}
        {!showFlagship && majors.length === 0 && supporting.length === 0 && <p className="text-mute">No projects in this category.</p>}
      </div>

      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </Section>
  )
}
