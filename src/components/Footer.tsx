import { PROFILE } from '../data/content'

export function Footer() {
  return (
    <footer className="theme-dark bg-bg pb-10 text-sm text-mute">
      <div className="container-x flex flex-col justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} {PROFILE.name}</p>
        <p>
          Design adapted from <a href="https://styleshout.com/" target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-line underline-offset-4 hover:text-accent">StyleShout</a>
        </p>
        <a href="#top" className="hover:text-ink">Back to top ↑</a>
      </div>
    </footer>
  )
}
