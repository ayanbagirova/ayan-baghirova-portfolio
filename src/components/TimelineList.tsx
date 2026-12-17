import { motion } from 'framer-motion'
import type { TimelineItem } from '../data/experience'
import Reveal from './Reveal'

/** Shared row layout for Experience and Education so both look identical. */
export default function TimelineList({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="mt-14 md:mt-20">
      <li aria-hidden className="block">
        <motion.span
          className="block h-px origin-left bg-line"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
      </li>
      {items.map((item, i) => (
        <li key={`${item.subtitle}-${item.title}`}>
          <Reveal delay={i * 0.06} y={18}>
            <article className="group grid gap-4 py-9 md:grid-cols-[200px_1fr] md:gap-10 md:px-7 md:py-11 lg:grid-cols-[260px_1fr]">
              <p className="font-sans text-[17px] text-muted/90">{item.period}</p>
              <div>
                <h3 className="font-sans text-2xl font-medium tracking-[-0.03em] md:text-[28px]">
                  {item.title}
                  <span className="font-normal text-muted"> — {item.subtitle}</span>
                </h3>
                <ul className="mt-4 max-w-[62ch] space-y-1.5 font-sans text-[17px] leading-relaxed text-muted">
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="mt-5 font-sans text-sm font-medium">{item.tags.join(' · ')}</p>
              </div>
            </article>
          </Reveal>
          <motion.span
            aria-hidden
            className="block h-px origin-left bg-line"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          />
        </li>
      ))}
    </ol>
  )
}
