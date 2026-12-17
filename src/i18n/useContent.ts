import { useMemo } from 'react'
import { education } from '../data/education'
import { experience, type TimelineItem } from '../data/experience'
import { projects, type Project } from '../data/projects'
import { useI18n } from './LanguageContext'
import type { TimelineText } from './types'

const mergeTimeline = (items: TimelineItem[], overrides: TimelineText[]): TimelineItem[] =>
  items.map((item, i) => (overrides[i] ? { ...item, ...overrides[i] } : item))

/**
 * Content from src/data merged with the active language's translations.
 * Anything without a translation falls back to the English data, so adding
 * a new project/experience entry never breaks the other languages.
 */
export function useContent() {
  const { t, lang } = useI18n()

  return useMemo(() => {
    const localizedProjects: Project[] = projects.map((p) => {
      const override = t.projects.bySlug[p.slug]
      return override ? { ...p, ...override } : p
    })
    return {
      t,
      lang,
      projects: localizedProjects,
      getProject: (slug: string) => localizedProjects.find((p) => p.slug === slug),
      experience: mergeTimeline(experience, t.experience.items),
      education: mergeTimeline(education, t.education.items),
    }
  }, [t, lang])
}
