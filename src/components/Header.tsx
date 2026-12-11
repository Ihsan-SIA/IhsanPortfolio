import { useEffect, useState } from 'react'
import { NAV, PROFILE } from '../data/content'
import { useActiveSection } from '../lib/hooks'
import { Icon } from './ui'

const IDS = NAV.map((n) => n.id)

export function Header({ onHome }: { onHome: boolean }) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(IDS, onHome)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc) }
  }, [open])

  return (
    <header className="theme-dark fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/95 text-ink backdrop-blur">
      <div className="mx-auto flex h-[4.25rem] w-full max-w-[96rem] items-center justify-between px-6 sm:px-10">
        <a href="#top" aria-label="Ihsan Sodeko, back to top"><img src="/images/ihlogo.svg" alt="" width={56} height={56} className="h-12 w-12" /></a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined}
              className={`border-b-2 py-1 text-[0.95rem] transition ${active === n.id ? 'border-accent text-ink' : 'border-transparent text-mute hover:text-ink'}`}>
              {n.label}
            </a>
          ))}
          <a href={PROFILE.cv} target="_blank" rel="noopener noreferrer" className="ml-2 border border-ink px-4 py-1.5 text-xs uppercase tracking-[0.25em] transition hover:bg-ink hover:text-bg">View CV</a>
        </nav>

        <button className="grid h-11 w-11 place-items-center border border-line md:hidden" onClick={() => setOpen((o) => !o)}
          aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <Icon.close /> : <Icon.menu />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="animate-fade border-t border-line bg-bg md:hidden" style={{ height: 'calc(100dvh - 4.25rem)' }}>
          <ul className="container-x flex flex-col py-6">
            {NAV.map((n) => (
              <li key={n.id} className="border-b border-line">
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className="flex items-center justify-between py-5 font-display text-3xl">{n.label}<Icon.arrow className="text-accent" /></a>
              </li>
            ))}
            <li className="pt-8"><a href={PROFILE.cv} target="_blank" rel="noopener noreferrer" className="btn-accent w-full"><Icon.external /> View CV</a></li>
          </ul>
        </nav>
      )}
    </header>
  )
}
