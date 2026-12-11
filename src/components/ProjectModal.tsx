import { useEffect, useRef, useState } from 'react'
import type { Project } from '../data/content'
import { Icon, TechList } from './ui'

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shot, setShot] = useState(0)
  const images = project.images ?? []

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    ref.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled])')
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; previous?.focus() }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 grid place-items-end bg-black/60 p-0 sm:place-items-center sm:p-6 animate-fade" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="modal-title"
        className="max-h-[92dvh] w-full max-w-3xl overflow-y-auto border border-line bg-bg outline-none sm:">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-bg/90 px-6 py-4 backdrop-blur">
          <p className="font-mono text-xs uppercase tracking-wider text-mute">{project.category}{project.year ? ` · ${project.year}` : ''}</p>
          <button onClick={onClose} aria-label="Close project details" className="grid h-9 w-9 place-items-center rounded-full border border-line hover:text-accent"><Icon.close /></button>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          {images.length > 0 && (
            <div>
              <img src={images[shot].src} alt={images[shot].alt} className="w-full border border-line" />
              {images.length > 1 && (
                <ul className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-7">
                  {images.map((im, i) => (
                    <li key={im.src}>
                      <button onClick={() => setShot(i)} aria-label={`Show screenshot: ${im.alt}`} aria-current={i === shot}
                        className={`block w-full overflow-hidden border-2 ${i === shot ? 'border-accent' : 'border-line opacity-70 hover:opacity-100'}`}>
                        <img src={im.src} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <div>
            <h3 id="modal-title" className="text-2xl font-semibold sm:text-3xl">{project.title}</h3>
            <p className="mt-1 text-accent">{project.role}</p>
            <p className="mt-4 text-mute">{project.summary}</p>
            {project.details.map((d) => <p key={d} className="mt-3 text-mute">{d}</p>)}
          </div>

          {project.highlights.length > 0 && (
            <ul className="grid gap-2 text-sm sm:grid-cols-2">
              {project.highlights.map((h) => <li key={h} className=" border border-line bg-surface px-4 py-2.5">{h}</li>)}
            </ul>
          )}
          {project.tech.length > 0 && <TechList items={project.tech} />}
          {project.links && (
            <div className="flex flex-wrap gap-3">
              {project.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn-primary">{l.label} <Icon.external /></a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
