import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useI18n } from '../i18n/LanguageContext'
import { EmailNotConfiguredError, sendContactEmail } from '../lib/sendEmail'
import { validateContact, type ContactErrors, type ContactValues } from '../lib/validation'

type Status = 'idle' | 'loading' | 'success' | 'error'

const empty: ContactValues = { name: '', email: '', subject: '', message: '' }

const fieldBase =
  'w-full rounded-xl border bg-mist px-4 py-3.5 font-sans text-base text-ink placeholder:text-ink/35 transition focus:border-ink focus:bg-white focus:outline-none'

export default function ContactForm() {
  const { t } = useI18n()
  const f = t.form
  const [values, setValues] = useState<ContactValues>(empty)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof ContactValues, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [errorKind, setErrorKind] = useState<'notConfigured' | 'error'>('error')
  const [trap, setTrap] = useState('') // honeypot — real users never fill this

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [e.target.name]: e.target.value }
    setValues(next)
    if (touched[e.target.name as keyof ContactValues]) setErrors(validateContact(next))
    if (status === 'success' || status === 'error') setStatus('idle')
  }

  const onBlur = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }))
    setErrors(validateContact(values))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'loading') return
    const found = validateContact(values)
    setErrors(found)
    setTouched({ name: true, email: true, subject: true, message: true })
    if (Object.keys(found).length) {
      document.getElementById(`field-${Object.keys(found)[0]}`)?.focus()
      return
    }
    if (trap) {
      // Bot: pretend success without sending anything.
      setStatus('success')
      return
    }
    setStatus('loading')
    try {
      await sendContactEmail(values)
      setStatus('success')
      setValues(empty)
      setTouched({})
      setErrors({})
    } catch (err) {
      // EmailJS errors carry { status, text } — the text says exactly what is wrong.
      console.error('EmailJS send failed:', err)
      setErrorKind(err instanceof EmailNotConfiguredError ? 'notConfigured' : 'error')
      setStatus('error')
    }
  }

  const field = (name: keyof ContactValues, label: string, placeholder: string, type = 'text') => {
    const errKey = touched[name] ? errors[name] : undefined
    const err = errKey ? f.errors[errKey] : undefined
    const id = `field-${name}`
    return (
      <div>
        <label htmlFor={id} className="mb-2 block font-sans text-[12px] font-medium uppercase tracking-[0.18em] text-muted">
          {label}
        </label>
        <input
          id={id}
          name={name}
          type={type}
          value={values[name]}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={name === 'name' ? 'name' : name === 'email' ? 'email' : 'off'}
          aria-invalid={!!err}
          aria-describedby={err ? `${id}-error` : undefined}
          required
          className={`${fieldBase} ${err ? 'border-red-400' : 'border-line'}`}
        />
        {err && (
          <p id={`${id}-error`} className="mt-1.5 font-sans text-sm text-red-600">
            {err}
          </p>
        )}
      </div>
    )
  }

  const messageKey = touched.message ? errors.message : undefined
  const messageErr = messageKey ? f.errors[messageKey] : undefined

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-5 rounded-[28px] border border-line/80 bg-white p-6 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.18)] md:p-8"
    >
      {field('name', f.name, f.phName)}
      {field('email', f.email, f.phEmail, 'email')}
      {field('subject', f.subject, f.phSubject)}

      <div>
        <label htmlFor="field-message" className="mb-2 block font-sans text-[12px] font-medium uppercase tracking-[0.18em] text-muted">
          {f.message}
        </label>
        <textarea
          id="field-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={f.phMessage}
          aria-invalid={!!messageErr}
          aria-describedby={messageErr ? 'field-message-error' : undefined}
          required
          className={`${fieldBase} resize-none ${messageErr ? 'border-red-400' : 'border-line'}`}
        />
        {messageErr && (
          <p id="field-message-error" className="mt-1.5 font-sans text-sm text-red-600">
            {messageErr}
          </p>
        )}
      </div>

      {/* Honeypot */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>
          Leave this field empty
          <input type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </label>
      </div>

      <motion.button
        type="submit"
        disabled={status === 'loading'}
        whileHover={status === 'loading' ? undefined : { scale: 1.015 }}
        whileTap={status === 'loading' ? undefined : { scale: 0.985 }}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 font-sans text-base font-medium text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === 'loading' ? (
          <>
            <Loader2 size={18} className="animate-spin" aria-hidden /> {f.sending}
          </>
        ) : (
          <>
            {f.send} <ArrowRight size={18} aria-hidden />
          </>
        )}
      </motion.button>

      <div aria-live="polite" role="status">
        <AnimatePresence mode="wait">
          {status === 'success' && (
            <motion.p
              key="ok"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-start gap-2 rounded-xl bg-lime/40 px-4 py-3 font-sans text-sm text-ink"
            >
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden />
              {f.success}
            </motion.p>
          )}
          {status === 'error' && (
            <motion.p
              key="err"
              role="alert"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 font-sans text-sm text-red-700"
            >
              <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden />
              {f[errorKind]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  )
}
