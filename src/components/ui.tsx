import type { ReactNode } from 'react'
import { TECH, type TechKey } from '../data/tech'

export function TechIcon({ id, size = 18 }: { id: TechKey; size?: number }) {
  const t = TECH[id]
  if (t.path) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
        <path d={t.path} />
      </svg>
    )
  }
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center rounded-[5px] border border-current font-mono font-semibold leading-none"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {t.glyph}
    </span>
  )
}

export function TechChip({ id }: { id: TechKey }) {
  return (
    <li className="inline-flex items-center gap-2 border border-line bg-raised px-3 py-1.5 text-sm text-ink">
      <span className="text-mute"><TechIcon id={id} size={16} /></span>
      {TECH[id].label}
    </li>
  )
}

export function TechList({ items }: { items: TechKey[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((i) => <TechChip key={i} id={i} />)}
    </ul>
  )
}

/** Hudson-style section header: a large faint number sitting behind a display title. */
export function SectionHeading({ num, title, intro, light }: { num?: string; eyebrow?: string; title: string; intro?: string; light?: boolean }) {
  return (
    <div className="reveal relative mb-14 sm:mb-20">
      {num && <span aria-hidden="true" className={`pointer-events-none absolute -left-2 -top-8 select-none font-sans text-[8rem] font-bold leading-none sm:-left-4 sm:text-[11rem] ${light ? 'text-ink/[.07]' : 'text-ink/[.06]'}`}>{num}</span>}
      <h2 className="relative text-5xl leading-none sm:text-7xl">{title}</h2>
      {intro && <p className="relative mt-6 max-w-xl text-lg text-mute">{intro}</p>}
    </div>
  )
}

export function Section({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`py-24 sm:py-32 ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  )
}

export const Icon = {
  arrow: (p: { className?: string }) => (
    <svg className={p.className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  ),
  back: (p: { className?: string }) => (
    <svg className={p.className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
  ),
  download: (p: { className?: string }) => (
    <svg className={p.className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 21h16" /></svg>
  ),
  external: (p: { className?: string }) => (
    <svg className={p.className} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
  ),
  close: (p: { className?: string }) => (
    <svg className={p.className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
  ),
  menu: (p: { className?: string }) => (
    <svg className={p.className} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
  ),
  sun: (p: { className?: string }) => (
    <svg className={p.className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
  ),
  moon: (p: { className?: string }) => (
    <svg className={p.className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
  ),
  mail: (p: { className?: string }) => (
    <svg className={p.className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
  ),
  github: (p: { className?: string }) => (
    <svg className={p.className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" /></svg>
  ),
  linkedin: (p: { className?: string }) => (
    <svg className={p.className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" /></svg>
  ),
  globe: (p: { className?: string }) => (
    <svg className={p.className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
  ),
}
