import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { useEffect, useLayoutEffect, type ReactNode } from 'react'
import { useI18n } from './i18n/LanguageContext'
import { initSmoothScroll, scrollToTop } from './lib/smoothScroll'
import { Route, Routes, useLocation } from 'react-router-dom'
import CustomCursor from './components/CustomCursor'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Contact from './pages/Contact'
import Home from './pages/Home'
import ProjectDetails from './pages/ProjectDetails'

function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.main
      id="main"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  )
}

/** Jump to the top on route change (unless a section target was requested). */
function ScrollManager() {
  const { pathname, state } = useLocation()
  useLayoutEffect(() => {
    if ((state as { scrollTo?: string } | null)?.scrollTo) return
    scrollToTop(true)
  }, [pathname, state])
  return null
}

export default function App() {
  const location = useLocation()
  const { t } = useI18n()
  useEffect(() => initSmoothScroll(), [])

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        {t.skip}
      </a>
      <ScrollManager />
      <CustomCursor />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
          <Route path="/projects/:slug" element={<PageTransition><ProjectDetails /></PageTransition>} />
          <Route path="*" element={<PageTransition><ProjectDetails /></PageTransition>} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </MotionConfig>
  )
}
