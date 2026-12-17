import { tools } from '../data/tools'
import { useContent } from '../i18n/useContent'
import Reveal from './Reveal'
import SplitHeading from './SplitHeading'

export default function About() {
  const { t, projects, experience } = useContent()
  const stats = [
    { value: String(projects.length).padStart(2, '0'), label: t.about.stats.projects },
    { value: String(tools.length), label: t.about.stats.tools },
    { value: String(experience.length).padStart(2, '0'), label: t.about.stats.experience },
    { value: 'BI', label: t.about.stats.degree },
  ]

  return (
    <section id="about" className="bg-mist py-24 md:py-32">
      <div className="gutter">
        <Reveal>
          <p className="eyebrow">{t.about.eyebrow}</p>
        </Reveal>

        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <SplitHeading
              text={t.about.heading}
              className="section-title max-w-[18ch] text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.06]"
            />
          </div>

          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.15}>
            <div className="space-y-6 font-sans text-[17px] leading-[1.75] text-muted">
              {t.about.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <ul className="mt-20 grid grid-cols-2 gap-3 md:mt-24 lg:grid-cols-4 lg:gap-4">
          {stats.map((s, i) => (
            <li key={s.value + i}>
              <Reveal delay={i * 0.08} y={20}>
                <div className="h-full rounded-[28px] border border-line/80 bg-white px-6 py-7 transition-shadow duration-300 hover:shadow-[0_12px_40px_-18px_rgba(0,0,0,0.18)] md:px-9 md:py-8">
                  <p className="font-mono text-5xl leading-none md:text-6xl">{s.value}</p>
                  <p className="mt-5 font-sans text-[12px] uppercase tracking-[0.18em] text-muted">
                    {s.label}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
