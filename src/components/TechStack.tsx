import { motion } from 'framer-motion'
import { tools } from '../data/tools'
import { useI18n } from '../i18n/LanguageContext'
import Reveal from './Reveal'
import SplitHeading from './SplitHeading'

export default function TechStack() {
  const { t } = useI18n()
  return (
    <section id="stack" className="bg-mist pb-24 md:pb-32">
      <div className="gutter grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="eyebrow">{t.tools.eyebrow}</p>
          </Reveal>
          <SplitHeading
            text={t.tools.heading}
            className="section-title mt-8 max-w-[12ch] text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08]"
          />
        </div>

        <ul className="flex flex-wrap content-start gap-3 lg:col-span-8 lg:col-start-5">
          {tools.map((tool, i) => (
            <motion.li
              key={tool}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
              className="cursor-default rounded-full border border-line bg-white px-6 py-3.5 font-sans text-[17px] shadow-[0_1px_0_rgba(0,0,0,0.02)] transition-colors hover:border-ink hover:bg-ink hover:text-white"
              data-cursor
            >
              {tool}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
