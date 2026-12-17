import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import { fmt } from '../i18n/LanguageContext'
import { useContent } from '../i18n/useContent'

const ease = [0.22, 1, 0.36, 1] as const

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-2 border-b border-line py-8 md:grid-cols-[286px_1fr] md:items-center md:gap-0 md:py-10">
      <dt className="font-mono text-[13px] uppercase tracking-wide text-muted">{label}</dt>
      <dd className="text-xl font-light">{children}</dd>
    </div>
  )
}

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Reveal>
      <div className="split items-start py-10 md:py-14">
        <p className="rule-label">{label}</p>
        <div>{children}</div>
      </div>
    </Reveal>
  )
}

export default function ProjectDetails() {
  const { slug = '' } = useParams()
  const { t, projects, getProject } = useContent()
  const d = t.details
  const project = getProject(slug)

  if (!project) {
    return (
      <section className="gutter flex min-h-[80svh] flex-col items-start justify-center gap-6 pt-32">
        <p className="font-mono text-[13px] uppercase">404</p>
        <h1 className="text-5xl font-light tracking-tight">{d.notFound}</h1>
        <Button to="/">{d.notFoundBack}</Button>
      </section>
    )
  }

  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="pt-28 md:pt-36">
      {/* Title */}
      <header className="gutter split items-start">
        <p className="font-mono text-[13px] uppercase tracking-wide md:pt-5">{d.work}</p>
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="text-[clamp(2.4rem,5.4vw,4.6rem)] font-light leading-[1.08] tracking-[-0.03em]"
          >
            {project.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease }}
            className="mt-8 max-w-[60ch] text-lg font-light leading-relaxed md:mt-12 md:text-xl"
          >
            {project.description}
          </motion.p>
        </div>
      </header>

      {/* Large preview */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease }}
        className="mt-14 px-4 md:mt-20 md:px-[18px]"
      >
        <div className="overflow-hidden rounded-2xl bg-[#f1f1f1]">
          <img
            src={project.image}
            alt={fmt(d.previewAlt, { title: project.title })}
            width={1600}
            height={1000}
            className="aspect-[16/10] w-full object-cover md:aspect-[16/9]"
          />
        </div>
      </motion.div>

      {/* Meta table */}
      <Reveal>
        <dl className="gutter mt-6 md:mt-12">
          <Row label={d.type}>{project.category}</Row>
          <Row label={d.year}>{project.year}</Row>
          <Row label={d.technologies}>
            <ul className="flex flex-wrap gap-3">
              {project.technologies.map((t) => (
                <li key={t} className="rounded bg-[#f1f1f1] px-2.5 py-1.5 font-mono text-[13px] uppercase tracking-wide">
                  {t}
                </li>
              ))}
            </ul>
          </Row>
          {(project.liveUrl || project.repoUrl) && (
            <Row label={d.links}>
              <div className="flex flex-wrap gap-x-8 gap-y-3 text-lg">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer noopener" className="group inline-flex items-center gap-1.5 underline underline-offset-4">
                    {d.live}
                    <ArrowUpRight size={18} strokeWidth={1.5} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                )}
                {project.repoUrl && (
                  <a href={project.repoUrl} target="_blank" rel="noreferrer noopener" className="group inline-flex items-center gap-1.5 underline underline-offset-4">
                    {d.repo}
                    <ArrowUpRight size={18} strokeWidth={1.5} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                )}
              </div>
            </Row>
          )}
        </dl>
      </Reveal>

      <div className="gutter mt-10 md:mt-16">
        <Block label={d.overview}>
          <p className="max-w-[40ch] text-[clamp(1.4rem,2.4vw,2rem)] font-light leading-[1.45]">
            {project.overview}
          </p>
        </Block>

        <Block label={d.features}>
          <ul className="max-w-[56ch] divide-y divide-line border-y border-line text-lg font-light">
            {project.features.map((f) => (
              <li key={f} className="py-4">
                {f}
              </li>
            ))}
          </ul>
        </Block>

        <Block label={d.role}>
          <ul className="max-w-[56ch] space-y-3 text-lg font-light leading-relaxed">
            {project.role.map((r) => (
              <li key={r} className="flex gap-3">
                <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-ink" aria-hidden />
                {r}
              </li>
            ))}
          </ul>
        </Block>
      </div>

      {/* Footer nav */}
      <div className="gutter mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-line py-12 md:mt-16">
        <Link
          to="/"
          state={{ scrollTo: 'projects' }}
          className="group inline-flex items-center gap-2 text-lg"
        >
          <ArrowLeft size={20} strokeWidth={1.5} className="transition-transform group-hover:-translate-x-1" />
          {d.back}
        </Link>
        {projects.length > 1 && (
          <Link to={`/projects/${next.slug}`} className="group inline-flex items-center gap-2 text-lg">
            {d.next}: {next.title}
            <ArrowUpRight size={20} strokeWidth={1.5} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
    </article>
  )
}
