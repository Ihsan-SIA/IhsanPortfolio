import { useEffect } from 'react'
import { About } from './components/About'
import { CaseStudy } from './components/CaseStudy'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { GitHubSection } from './components/GitHubSection'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Testimonials } from './components/Testimonials'
import { useReveal, useRoute } from './lib/hooks'

export default function App() {
  const route = useRoute()
  useReveal(route)

  // After switching between the case study and the home page, honour the target anchor.
  useEffect(() => {
    if (route !== 'home') return
    const id = window.location.hash.replace('#', '')
    if (!id || id === 'top') return
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
    requestAnimationFrame(go)
    const t = window.setTimeout(go, 400) // re-align after late layout (e.g. GitHub block)
    return () => window.clearTimeout(t)
  }, [route])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink">Skip to content</a>
      <Header onHome={route === 'home'} />
      <div id="main">
        {route === 'case-study' ? (
          <CaseStudy />
        ) : (
          <main>
            <Hero />
            <About />
            <Experience />
            <Projects />
            <Testimonials />
            <GitHubSection />
          </main>
        )}
        <Contact />
      </div>
      <Footer />
    </>
  )
}
