export interface ContactValues {
  name: string
  email: string
  subject: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateContact(v: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  if (!v.name.trim()) errors.name = 'Please enter your name.'
  if (!v.email.trim()) errors.email = 'Please enter your email.'
  else if (!EMAIL_RE.test(v.email.trim())) errors.email = 'Please enter a valid email address.'
  if (!v.subject.trim()) errors.subject = 'Please add a subject.'
  if (!v.message.trim()) errors.message = 'Please write a message.'
  else if (v.message.trim().length < 10) errors.message = 'Message should be at least 10 characters.'
  return errors
}
