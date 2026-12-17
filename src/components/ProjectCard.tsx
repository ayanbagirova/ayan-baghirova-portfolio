import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { fmt, useI18n } from '../i18n/LanguageContext'
import Reveal from './Reveal'

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t } = useI18n()
  return (
    <Reveal delay={(index % 2) * 0.1}>
      <Link
        to={`/projects/${project.slug}`}
        className="group block"
        aria-label={`${t.projects.view}: ${project.title}`}
      >
        <div className="overflow-hidden rounded-2xl bg-[#f1f1f1]">
          <motion.img
            src={project.image}
            alt={fmt(t.details.previewAlt, { title: project.title })}
            loading="lazy"
            width={1600}
            height={1000}
            className="aspect-[16/10] w-full object-cover"
            whileHover={{ scale: 1.035 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        <div className="flex items-center gap-4 px-1 pt-7 md:px-[72px] md:pt-9">
          <h3 className="text-2xl font-medium tracking-tight md:text-[28px]">{project.title}</h3>
          <span className="relative h-px flex-1 bg-ink/15">
            <span className="absolute inset-y-0 left-0 w-0 bg-ink transition-all duration-500 group-hover:w-full" />
          </span>
          <span className="text-base">{project.category}</span>
        </div>

        <div className="px-1 pt-4 md:px-[72px]">
          <p className="max-w-[52ch] text-base font-light leading-relaxed text-ink/65">
            {project.description}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.projects.techLabel}>
            {project.technologies.map((t) => (
              <li
                key={t}
                className="rounded bg-[#f1f1f1] px-2 py-1 font-mono text-[11px] uppercase tracking-wide"
              >
                {t}
              </li>
            ))}
          </ul>
          <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-medium">
            <span className="border-b border-transparent transition-colors group-hover:border-ink">
              {t.projects.view}
            </span>
            <ArrowUpRight
              size={17}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </Link>
    </Reveal>
  )
}
