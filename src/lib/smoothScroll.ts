import Lenis from 'lenis'

let lenis: Lenis | null = null

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Starts inertia scrolling (Lenis). Returns a cleanup function. */
export function initSmoothScroll() {
  if (prefersReducedMotion()) return () => {}
  lenis = new Lenis({
    duration: 1.3,
    // Exponential ease-out: quick start, long soft landing
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  })
  let raf = 0
  const loop = (time: number) => {
    lenis?.raf(time)
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)
  return () => {
    cancelAnimationFrame(raf)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { duration: 1.6, force: true })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function scrollToTop(immediate = false) {
  // force: still works while the mobile menu has the scroller paused
  if (lenis) lenis.scrollTo(0, { immediate, duration: 1.4, force: true })
  else window.scrollTo({ top: 0, left: 0, behavior: immediate ? 'instant' : 'smooth' })
}

/** Used by the mobile menu so the page behind it doesn't scroll. */
export function setScrollLocked(locked: boolean) {
  if (locked) lenis?.stop()
  else lenis?.start()
  document.body.style.overflow = locked ? 'hidden' : ''
}
