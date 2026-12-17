/** Central place for personal details. Values come from env vars with safe fallbacks. */
export const site = {
  name: 'Ayan Baghirova',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'hello@example.com',
  linkedin: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com',
  github: import.meta.env.VITE_GITHUB_URL || 'https://github.com',
} as const

/** Section ids used for smooth scrolling; labels live in src/i18n. */
export const navIds = ['about', 'experience', 'projects', 'contact'] as const
export type NavId = (typeof navIds)[number]
