import type { FormErrorKey } from '../i18n/types'

export interface ContactValues {
  name: string
  email: string
  subject: string
  message: string
}

/** Errors are keys, translated by the form for the active language. */
export type ContactErrors = Partial<Record<keyof ContactValues, FormErrorKey>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateContact(v: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  if (!v.name.trim()) errors.name = 'nameRequired'
  if (!v.email.trim()) errors.email = 'emailRequired'
  else if (!EMAIL_RE.test(v.email.trim())) errors.email = 'emailInvalid'
  if (!v.subject.trim()) errors.subject = 'subjectRequired'
  if (!v.message.trim()) errors.message = 'messageRequired'
  else if (v.message.trim().length < 10) errors.message = 'messageShort'
  return errors
}
