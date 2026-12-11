import { useEffect, useState } from 'react'
import { PROFILE } from '../data/content'
import { Icon } from './ui'

interface Repo { id: number; name: string; html_url: string; description: string | null; language: string | null; pushed_at: string; fork: boolean }
interface User { public_repos: number; followers: number }

/**
 * Live GitHub data from the public REST API. If the request fails (offline, rate limit),
 * the whole block hides itself rather than showing stale or invented numbers.
 */
export function GitHubSection() {
  const [user, setUser] = useState<User | null>(null)
  const [repos, setRepos] = useState<Repo[]>([])

  useEffect(() => {
    const ctl = new AbortController()
    const base = `https://api.github.com/users/${PROFILE.githubUser}`
    Promise.all([
      fetch(base, { signal: ctl.signal }).then((r) => (r.ok ? r.json() : Promise.reject())),
      fetch(`${base}/repos?sort=pushed&per_page=12`, { signal: ctl.signal }).then((r) => (r.ok ? r.json() : Promise.reject())),
    ])
      .then(([u, r]: [User, Repo[]]) => { setUser(u); setRepos(r.filter((x) => !x.fork).slice(0, 4)) })
      .catch(() => { /* leave hidden */ })
    return () => ctl.abort()
  }, [])

  if (!user) return null
  return (
    <section aria-label="GitHub activity" className="py-24 sm:py-28">
      <div className="container-x">
        <div className="reveal card p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Live from GitHub</p>
              <h2 className="mt-2 text-2xl font-semibold">Recently active repositories</h2>
            </div>
            <div className="flex gap-6 font-mono text-sm">
              <p><span className="text-2xl text-accent">{user.public_repos}</span> public repos</p>
              <p><span className="text-2xl text-accent">{user.followers}</span> followers</p>
            </div>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {repos.map((r) => (
              <li key={r.id}>
                <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="block h-full border border-line bg-raised p-4 transition hover:border-accent">
                  <span className="flex items-center justify-between font-medium">{r.name}<Icon.external /></span>
                  <span className="mt-1 block text-sm text-mute line-clamp-2">{r.description ?? 'No description'}</span>
                  <span className="mt-3 block font-mono text-xs text-mute">{r.language ?? '—'} · updated {new Date(r.pushed_at).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
