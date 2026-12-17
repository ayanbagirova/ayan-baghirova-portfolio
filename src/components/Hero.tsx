import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { site } from '../data/site'
import { useSectionNav } from '../hooks/useSectionNav'
import Button from './Button'

const ease = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const goTo = useSectionNav()

  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col justify-center">
      <div className="gutter split items-center pb-24 pt-32 md:pb-0 md:pt-0">
        {/* Left column — scroll cue */}
        <motion.button
          type="button"
          onClick={() => goTo('about')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="group order-2 hidden items-center gap-4 self-start md:order-1 md:flex md:self-center"
          aria-label="Scroll to About"
        >
          <span className="grid h-[50px] w-[50px] place-items-center rounded-full border border-ink transition-colors group-hover:bg-ink group-hover:text-white">
            <ArrowDown size={22} strokeWidth={1.25} />
          </span>
          <span className="font-mono text-[13px] uppercase tracking-wide">Scroll for more</span>
        </motion.button>

        {/* Right column — headline */}
        <div className="order-1 md:order-2">
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
            className="max-w-[16ch] text-[clamp(2.5rem,6.2vw,5.4rem)] font-light leading-[1.08] tracking-[-0.03em] md:max-w-[17ch]"
          >
            I’m {site.name}. I build modern,{' '}
            <span className="relative inline-block">
              <motion.span
                aria-hidden
                className="absolute inset-0 origin-left bg-lime"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.7, duration: 0.8, ease }}
              />
              <span className="relative">web applications</span>
            </span>
            .
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8, ease }}
            className="mt-10 max-w-[46ch] text-lg font-light leading-relaxed text-ink/70 md:mt-14"
          >
            A Frontend Developer turning UI/UX designs into fast, accessible and
            interactive digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 md:mt-12"
          >
            <Button onClick={() => goTo('projects')}>View Projects</Button>
            <span className="text-[15px] font-medium uppercase tracking-wide">
            Based in Baku Azerbaijan
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
