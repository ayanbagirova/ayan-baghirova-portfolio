import emailjs from '@emailjs/browser'
import type { ContactValues } from './validation'

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined

const isPlaceholder = (v?: string) => !v || v.startsWith('your_')

export const isEmailConfigured = !isPlaceholder(serviceId) && !isPlaceholder(templateId) && !isPlaceholder(publicKey)

export class EmailNotConfiguredError extends Error {
  constructor() {
    super('Email service is not configured')
    this.name = 'EmailNotConfiguredError'
  }
}

/**
 * Sends the form through EmailJS. Template variables available in your
 * EmailJS template: {{from_name}}, {{reply_to}}, {{subject}}, {{message}}.
 * Throws if EmailJS isn't configured, so the UI never reports a fake success.
 */
export async function sendContactEmail(values: ContactValues) {
  if (!isEmailConfigured) throw new EmailNotConfiguredError()
  return emailjs.send(
    serviceId!,
    templateId!,
    {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    },
    { publicKey: publicKey! },
  )
}
