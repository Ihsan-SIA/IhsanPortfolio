import { useEffect } from 'react'
import { CASE_STUDY as C } from '../data/content'
import { ArchitectureDiagram, WireDocument, WireImport, WireScope } from './Diagrams'
import { Icon, TechList } from './ui'

function Block({ id, num, title, children }: { id: string; num: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="reveal grid gap-6 border-t border-line py-12 md:grid-cols-[200px_1fr] md:gap-12">
      <div>
        <p className="eyebrow">{num}</p>
        <h2 className="mt-2 text-2xl font-semibold">{title}</h2>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

export function CaseStudy() {
  useEffect(() => { window.scrollTo({ top: 0 }); document.title = `${C.title} | Ihsan-Ahmad Sodeko` ; return () => { document.title = 'Ihsan-Ahmad Sodeko | Full-Stack Software Engineer' } }, [])

  return (
    <main className="pt-24">
      <div className="container-x">
        <a href="#projects" className="inline-flex items-center gap-2 text-sm text-mute hover:text-accent"><Icon.back /> All projects</a>

        <header className="py-12 sm:py-16">
          <p className="eyebrow">Engineering case study</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.08] sm:text-6xl">{C.title}</h1>
          <p className="mt-6 max-w-2xl text-xl text-mute">{C.tagline}</p>
          <dl className="mt-10 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {C.facts.map((f) => (
              <div key={f.label} className="bg-surface p-5">
                <dt className="font-mono text-xs uppercase tracking-wider text-mute">{f.label}</dt>
                <dd className="mt-2 font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <Block id="overview" num="01" title="Project overview"><p className="text-lg leading-relaxed text-mute">{C.overview}</p></Block>

        <Block id="problem" num="02" title="Business problem">
          <div className="space-y-4 text-lg leading-relaxed text-mute">{C.problem.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
        </Block>

        <Block id="role" num="03" title="My role and contributions">
          <ul className="grid gap-3 sm:grid-cols-2">
            {C.role.map((r) => <li key={r} className="card p-4 text-mute">{r}</li>)}
          </ul>
        </Block>

        <Block id="architecture" num="04" title="System architecture">
          <p className="mb-6 text-lg text-mute">A React frontend talks to a layered .NET 8 backend. Each layer has one job, and infrastructure concerns sit at the edge, so business rules stay independent of storage and delivery.</p>
          <div className="card overflow-x-auto p-3 sm:p-6"><div className="min-w-[640px]"><ArchitectureDiagram /></div></div>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            {C.layers.map((l) => (
              <div key={l.name} className="card p-5"><dt className="font-mono text-sm text-accent">{l.name}</dt><dd className="mt-2 text-sm text-mute">{l.body}</dd></div>
            ))}
          </dl>
        </Block>

        <Block id="decisions" num="05" title="Engineering decisions">
          <ol className="space-y-5">
            {C.decisions.map((d, i) => (
              <li key={d.title} className="flex gap-4">
                <span className="mt-1 font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
                <div><h3 className="font-sans text-lg font-semibold tracking-normal">{d.title}</h3><p className="mt-1 text-mute">{d.body}</p></div>
              </li>
            ))}
          </ol>
        </Block>

        <Block id="challenges" num="06" title="Challenges and solutions">
          <div className="space-y-5">
            {C.challenges.map((c) => (
              <article key={c.title} className="card p-6">
                <h3 className="font-sans text-lg font-semibold tracking-normal">{c.title}</h3>
                <p className="mt-3 text-sm text-mute"><span className="font-mono text-xs uppercase tracking-wider text-ink">Challenge </span>{c.problem}</p>
                <p className="mt-2 text-sm text-mute"><span className="font-mono text-xs uppercase tracking-wider text-accent">Solution </span>{c.solution}</p>
              </article>
            ))}
          </div>
        </Block>

        <Block id="capabilities" num="07" title="Core capabilities">
          <ul className="grid gap-3 sm:grid-cols-2">
            {C.capabilities.map((c) => (
              <li key={c} className="flex gap-3 text-mute"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{c}</li>
            ))}
          </ul>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <figure><WireScope /><figcaption className="mt-2 text-xs text-mute">Scope-based access, schematic</figcaption></figure>
            <figure><WireImport /><figcaption className="mt-2 text-xs text-mute">Row-level import validation, schematic</figcaption></figure>
            <figure><WireDocument /><figcaption className="mt-2 text-xs text-mute">Generated standard documents, schematic</figcaption></figure>
          </div>
          <p className="mt-3 text-xs text-mute">Illustrative wireframes with placeholder content. They are not screenshots, and contain no real data.</p>
        </Block>

        <Block id="stack" num="08" title="Technology stack">
          <div className="space-y-6">
            {C.stack.map((s) => (
              <div key={s.group}><h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-mute">{s.group}</h3><TechList items={s.items} /></div>
            ))}
          </div>
        </Block>

        <Block id="deployment" num="09" title="Deployment architecture">
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {C.deployment.map((d) => (
              <div key={d.label} className="card p-5"><dt className="font-mono text-xs uppercase tracking-wider text-mute">{d.label}</dt><dd className="mt-2 font-medium">{d.value}</dd></div>
            ))}
          </dl>
          <p className="mt-6 text-mute">The backend is containerised with Docker. GitHub Actions automates the deployment workflow, so releases follow the same repeatable path each time.</p>
        </Block>

        <Block id="impact" num="10" title="Business and operational impact">
          <ul className="space-y-3">
            {C.impact.map((i) => <li key={i} className="flex gap-3 text-lg text-mute"><span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{i}</li>)}
          </ul>
        </Block>

        <aside className="my-12 border border-line bg-surface p-6 text-sm text-mute">
          <p className="font-medium text-ink">A note on confidentiality</p>
          <p className="mt-2">{C.confidentiality}</p>
        </aside>

        <div className="flex flex-wrap gap-3 pb-24">
          <a href="#projects" className="btn-ghost"><Icon.back /> Back to projects</a>
          <a href="#contact" className="btn-primary">Discuss a project <Icon.arrow /></a>
        </div>
      </div>
    </main>
  )
}
