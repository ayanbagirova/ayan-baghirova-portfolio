import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { az } from './az'
import { en } from './en'
import { ru } from './ru'
import type { Dictionary, Lang } from './types'

export const dictionaries: Record<Lang, Dictionary> = { en, az, ru }
export const languages: { code: Lang; label: string }[] = [
  { code: 'az', label: 'Azərbaycan' },
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
]

const STORAGE_KEY = 'portfolio-lang'

function detectLanguage(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && saved in dictionaries) return saved as Lang
  } catch {
    /* storage unavailable */
  }
  const browser = navigator.language.slice(0, 2).toLowerCase()
  return browser === 'az' || browser === 'ru' ? browser : 'en'
}

interface I18nValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Dictionary
}

const I18nContext = createContext<I18nValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(detectLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, t: dictionaries[lang] }), [lang])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <LanguageProvider>')
  return ctx
}

/** Replaces {placeholders} in a translated string. */
export function fmt(text: string, vars: Record<string, string>) {
  return text.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? '')
}
