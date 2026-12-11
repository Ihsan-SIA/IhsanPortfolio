import { useState } from 'react'
import { TechIcon } from './ui'
import type { TechKey } from '../data/tech'

const LAYERS: { name: string; tech: string; icons: TechKey[]; body: string }[] = [
  { name: 'Client', tech: 'React · TypeScript · Tailwind', icons: ['react', 'typescript', 'tailwind'], body: 'The React and TypeScript frontend, integrated with the API and deployed on Vercel.' },
  { name: 'API', tech: 'ASP.NET Core Web API', icons: ['aspnetcore', 'rest'], body: 'REST endpoints with authentication, role-based permissions and scope restrictions by site, department and unit.' },
  { name: 'Application', tech: 'Use cases and validation', icons: ['csharp'], body: 'Business workflows: validation, duplicate prevention, reporting logic and bulk operations.' },
  { name: 'Domain', tech: 'Entities and rules', icons: ['dotnet'], body: 'The core entities and business rules, kept independent of storage and delivery.' },
  { name: 'Infrastructure', tech: 'EF Core · QuestPDF · ClosedXML', icons: ['efcore', 'questpdf', 'closedxml'], body: 'Data access, background workers, PDF generation, Excel imports, audit logging and the email outbox.' },
  { name: 'Database', tech: 'PostgreSQL on Supabase', icons: ['postgres', 'supabase'], body: 'Migrated from SQL Server to PostgreSQL with Entity Framework Core, Npgsql and custom transfer tooling.' },
]

/** Interactive map of the flagship system: a request travels down the layers; click a layer to read what I built there. */
export function SystemMap() {
  const [sel, setSel] = useState<number | null>(null)
  const active = sel === null ? null : LAYERS[sel]

  return (
    <div className="card relative p-4 sm:p-5" role="group" aria-label="Layers of the enterprise platform I built">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="font-display text-lg font-semibold">The platform I built</p>
        <span className="flex items-center gap-2 text-xs text-mute"><span className="h-2 w-2 rounded-full bg-hot" aria-hidden="true" />In production</span>
      </div>

      <div className="relative">
        <span aria-hidden="true" className="absolute bottom-3 left-[27px] top-3 w-px bg-line" />
        <ol className="relative space-y-2">
          {LAYERS.map((l, i) => (
            <li key={l.name}>
              <button type="button" onClick={() => setSel(sel === i ? null : i)} aria-pressed={sel === i}
                style={{ ['--i' as string]: i }}
                className="sysmap-row flex w-full items-center gap-4 border border-line bg-surface py-2.5 pl-3 pr-3 text-left transition-colors hover:border-accent">
                <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line bg-bg text-xs text-mute">{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold leading-tight">{l.name}</span>
                  <span className="block truncate text-sm text-mute">{l.tech}</span>
                </span>
                <span className="hidden gap-2 text-mute sm:flex" aria-hidden="true">{l.icons.slice(0, 3).map((t) => <TechIcon key={t} id={t} size={16} />)}</span>
              </button>
            </li>
          ))}
        </ol>
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-[27px] top-3 z-10 w-px">
          <span className="sysmap-packet absolute -left-[4px] h-2.5 w-2.5 rounded-full bg-hot shadow-[0_0_12px_rgb(var(--hot))]" />
        </span>
      </div>

      <p className="mt-4 min-h-[3.5rem] bg-raised px-4 py-3 text-sm text-mute" aria-live="polite">
        {active ? <><span className="font-semibold text-ink">{active.name}. </span>{active.body}</> : 'Select a layer to see what I built there.'}
      </p>
    </div>
  )
}
