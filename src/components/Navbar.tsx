import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navIds, site } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { useSectionNav } from '../hooks/useSectionNav'
import { useI18n } from '../i18n/LanguageContext'
import { scrollToTop, setScrollLocked } from '../lib/smoothScroll'
import Button from './Button'
import LanguageSwitcher from './LanguageSwitcher'

export default function Navbar() {
  const { pathname } = useLocation()
  const { t } = useI18n()
  const goTo = useSectionNav()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const ids = useMemo(() => [...navIds], [])
  const spy = useActiveSection(ids)
  // Home page: follow scroll position. Contact page: highlight "Contact".
  const active = pathname === '/' ? spy : pathname === '/contact' ? 'contact' : ''

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    setScrollLocked(open)
    return () => setScrollLocked(false)
  }, [open])

const handleNav = (id: string) => {
  setOpen(false)
  // Wait a moment so the menu finishes unlocking the page first.
  // "Contact" scrolls to the footer on Home; on other pages it goes home first.
  window.setTimeout(() => goTo(id), 150)
}

  const linkClass = (id: string) =>
    `relative py-1 text-[15px] transition-colors ${
      active === id ? 'text-ink' : 'text-ink/60 hover:text-ink'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-line/70 bg-white/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label={t.nav.primary}
        className="flex h-[60px] items-center justify-between px-4 md:h-[68px] md:px-[18px]"
      >
        <Link
          to="/"
          onClick={() => {
            if (pathname === '/') scrollToTop()
          }}
          className="text-[15px] font-semibold uppercase tracking-tight md:text-base"
        >
          {site.name}
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-10 md:flex lg:gap-12">
          <ul className="flex items-center gap-10 lg:gap-14">
            {navIds.map((id) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => handleNav(id)}
                  className={linkClass(id)}
                  aria-current={active === id ? 'true' : undefined}
                >
                  {t.nav[id]}
                  {active === id && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-ink"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Button to="/contact">{t.nav.letsTalk}</Button>
          </div>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-1 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            className="grid h-11 w-11 place-items-center"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 60px)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-white md:hidden"
          >
            <ul className="flex flex-col gap-2 px-5 pt-8">
              {navIds.map((id, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06 }}
                >
                  <button
                    type="button"
                    onClick={() => handleNav(id)}
                    className={`block w-full border-b border-line py-5 text-left text-4xl tracking-tight ${
                      active === id ? 'text-ink' : 'text-ink/55'
                    }`}
                  >
                    {t.nav[id]}
                  </button>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="pt-8"
              >
                <Button to="/contact">{t.nav.letsTalk}</Button>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
