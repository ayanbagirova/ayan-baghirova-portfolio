import { motion } from 'framer-motion'
import ContactForm from '../components/ContactForm'
import { site } from '../data/site'

const ease = [0.22, 1, 0.36, 1] as const

export default function Contact() {
  return (
    <section className="min-h-[100svh] bg-mist pb-24 pt-32 md:pb-32 md:pt-44">
      <div className="gutter grid items-start gap-14 lg:grid-cols-12 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="lg:col-span-6"
        >
          <p className="font-sans text-[13px] font-medium uppercase tracking-[0.2em] text-accent">Contact</p>
          <h1 className="section-title mt-6 max-w-[12ch] text-[clamp(2.8rem,6.2vw,5.4rem)] leading-[1.02]">
            Let’s build something together.
          </h1>
          <p className="mt-8 max-w-[44ch] font-sans text-lg leading-relaxed text-muted">
            Have a project in mind, an opportunity to share, or just want to say hello? Drop me a
            message and I’ll get back to you as soon as I can.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-10 inline-block font-sans text-lg font-semibold underline decoration-1 underline-offset-4 transition-colors hover:text-accent"
          >
            {site.email}
          </a>
          <p className="mt-4 font-sans text-base text-muted">Frontend Developer</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="lg:col-span-5 lg:col-start-8"
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  )
}
