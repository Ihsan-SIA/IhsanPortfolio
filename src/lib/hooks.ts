import { useEffect, useState } from 'react'

export const CASE_STUDY_HASH = '#/case-study'

export function useRoute() {
  const read = () => (window.location.hash.startsWith(CASE_STUDY_HASH) ? 'case-study' : 'home')
  const [route, setRoute] = useState<'home' | 'case-study'>(read)
  useEffect(() => {
    const on = () => setRoute(read())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

/** Adds .in to every .reveal element as it scrolls into view. */
export function useReveal(dep: unknown) {
  useEffect(() => {
    const root = document.documentElement
    if (!('IntersectionObserver' in window)) return
    root.classList.add('js-reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    document.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

export function useActiveSection(ids: string[], enabled: boolean) {
  const [active, setActive] = useState('')
  useEffect(() => {
    if (!enabled) { setActive(''); return }
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids, enabled])
  return active
}
