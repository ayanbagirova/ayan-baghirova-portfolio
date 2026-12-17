import { experience } from '../data/experience'
import { projects } from '../data/projects'
import { site } from '../data/site'
import { tools } from '../data/tools'
import Reveal from './Reveal'
import SplitHeading from './SplitHeading'

const stats = [
  { value: String(projects.length).padStart(2, '0'), label: 'Featured projects' },
  { value: String(tools.length), label: 'Tools & technologies' },
  { value: String(experience.length).padStart(2, '0'), label: 'Internships & experience' },
  { value: 'BI', label: 'Business Informatics graduate' },
]

// Split the supplied bio into sentences so it reads as short, scannable paragraphs.
const sentences = site.about.match(/[^.]+\./g)?.map((s) => s.trim()) ?? [site.about]
const paragraphs = [sentences.slice(0, 2).join(' '), sentences.slice(2).join(' ')].filter(Boolean)

export default function About() {
  return (
    <section id="about" className="bg-mist py-24 md:py-32">
      <div className="gutter">
        <Reveal>
          <p className="eyebrow">(01) About</p>
        </Reveal>

        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <SplitHeading
              text="A frontend developer who turns designs into responsive, interactive experiences."
              className="section-title max-w-[18ch] text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.06]"
            />
          </div>

          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.15}>
            <div className="space-y-6 font-sans text-[17px] leading-[1.75] text-muted">
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <ul className="mt-20 grid grid-cols-2 gap-3 md:mt-24 lg:grid-cols-4 lg:gap-4">
          {stats.map((s, i) => (
            <li key={s.label}>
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
