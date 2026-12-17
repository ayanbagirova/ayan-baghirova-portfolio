import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown, Globe } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { languages, useI18n } from '../i18n/LanguageContext'

/** Small AZ / EN / RU dropdown styled to match the navbar button. */
export default function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.lang.label}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white/70 px-3 py-[11px] font-mono text-[13px] uppercase backdrop-blur transition-colors hover:border-ink"
      >
        <Globe size={15} strokeWidth={1.5} aria-hidden />
        {lang}
        <ChevronDown
          size={14}
          strokeWidth={1.75}
          aria-hidden
          className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={t.lang.label}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-full z-50 mt-2 min-w-[168px] origin-top-right rounded-xl border border-line bg-white p-1 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)]"
          >
            {languages.map((l) => (
              <li key={l.code} role="option" aria-selected={l.code === lang}>
                <button
                  type="button"
                  onClick={() => {
                    setLang(l.code)
                    setOpen(false)
                  }}
                  className={`flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left text-[15px] transition-colors hover:bg-mist ${
                    l.code === lang ? 'text-ink' : 'text-ink/65'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 font-mono text-[12px] uppercase">{l.code}</span>
                    {l.label}
                  </span>
                  {l.code === lang && <Check size={15} strokeWidth={2} aria-hidden />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
