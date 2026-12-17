import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import About from '../components/About'
import Education from '../components/Education'
import Experience from '../components/Experience'
import { scrollToSection } from '../lib/smoothScroll'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import TechStack from '../components/TechStack'

/** Section order: Hero → About → Tools & Technologies → Experience → Education → Projects (→ Footer in layout). */
export default function Home() {
  const { state } = useLocation()
  const target = (state as { scrollTo?: string } | null)?.scrollTo

  // Arriving from another page (e.g. "Back to Projects", or a nav link from /contact)
  useEffect(() => {
    if (!target) return
    const t = window.setTimeout(() => scrollToSection(target), 450)
    return () => window.clearTimeout(t)
  }, [target])

  return (
    <>
      <Hero />
      <About />
      <TechStack />
      <Experience />
      <Education />
      <Projects />
    </>
  )
}
