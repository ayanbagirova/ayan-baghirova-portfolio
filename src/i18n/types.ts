export type Lang = 'az' | 'en' | 'ru'

export interface ProjectText {
  category: string
  description: string
  overview: string
  features: string[]
  role: string[]
}

export interface TimelineText {
  title: string
  subtitle: string
  period: string
  points: string[]
  tags: string[]
}

export type FormErrorKey =
  | 'nameRequired'
  | 'emailRequired'
  | 'emailInvalid'
  | 'subjectRequired'
  | 'messageRequired'
  | 'messageShort'

export interface Dictionary {
  skip: string
  nav: {
    about: string
    experience: string
    projects: string
    contact: string
    letsTalk: string
    primary: string
    openMenu: string
    closeMenu: string
  }
  lang: { label: string }
  hero: {
    /** {name} is replaced with the site owner's name */
    titleBefore: string
    titleHighlight: string
    titleAfter: string
    intro: string
    cta: string
    scroll: string
    scrollAria: string
    jobTitle: string
  }
  about: {
    eyebrow: string
    heading: string
    bio: string[]
    stats: { projects: string; tools: string; experience: string; degree: string }
  }
  tools: { eyebrow: string; heading: string }
  /** `items` override the English entries in data/experience.ts by index */
  experience: { eyebrow: string; heading: string; items: TimelineText[] }
  education: { eyebrow: string; heading: string; items: TimelineText[] }
  projects: {
    eyebrow: string
    heading: string
    view: string
    techLabel: string
    /** Overrides for entries in data/projects.ts, keyed by slug. Missing = English. */
    bySlug: Record<string, ProjectText>
  }
  footer: { contact: string; title: string; text: string; button: string; rights: string }
  contact: { eyebrow: string; title: string; text: string }
  form: {
    name: string
    email: string
    subject: string
    message: string
    phName: string
    phEmail: string
    phSubject: string
    phMessage: string
    send: string
    sending: string
    success: string
    error: string
    notConfigured: string
    errors: Record<FormErrorKey, string>
  }
  details: {
    work: string
    type: string
    year: string
    technologies: string
    links: string
    live: string
    repo: string
    overview: string
    features: string
    role: string
    back: string
    next: string
    notFound: string
    notFoundBack: string
    /** {title} is replaced with the project title */
    previewAlt: string
  }
}
