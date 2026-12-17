/** Central place for personal details. Values come from env vars with safe fallbacks. */
export const site = {
  name: 'Ayan Baghirova',
  title: 'Frontend Developer',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'hello@example.com',
  linkedin: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com',
  github: import.meta.env.VITE_GITHUB_URL || 'https://github.com',
  about:
    'I am a Business Informatics graduate with a strong interest in frontend development and creating modern, user-friendly web applications. I enjoy transforming UI/UX designs into responsive and interactive digital experiences. I continuously improve my technical skills and explore new technologies.',
} as const

export interface NavItem {
  label: string
  id: string
}

export const navItems: NavItem[] = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
]
