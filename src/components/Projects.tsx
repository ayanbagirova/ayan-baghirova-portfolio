import { useContent } from '../i18n/useContent'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import SplitHeading from './SplitHeading'

export default function Projects() {
  const { t, projects } = useContent()
  return (
    <section id="projects" className="bg-white py-24 md:py-32">
      <div className="gutter split items-start pb-14 md:pb-20">
        <Reveal>
          <p className="font-mono text-[13px] uppercase tracking-wide">{t.projects.eyebrow}</p>
        </Reveal>
        <SplitHeading
          text={t.projects.heading}
          delay={0.08}
          className="text-[clamp(2.2rem,4.6vw,4rem)] font-light leading-[1.1] tracking-[-0.025em]"
        />
      </div>

      <div className="grid gap-x-[18px] gap-y-16 px-4 md:grid-cols-2 md:px-[18px] md:gap-y-20">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
