import { ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'
import Button from './Button'
import Reveal from './Reveal'
import SplitHeading from './SplitHeading'

const socials = [
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'GitHub', href: site.github },
]

export default function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="gutter pb-10 pt-8 md:pt-10">
        <div className="split items-start">
          <p className="rule-label !text-white">Contact</p>
          <ul className="flex flex-wrap gap-x-10 gap-y-3 text-[15px]">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 transition-colors hover:text-lime"
                >
                  {s.label}
                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="split mt-24 md:mt-36">
          <span className="hidden md:block" aria-hidden />
          <div>
            <SplitHeading
              text="Got an idea? Let’s get in touch."
              className="max-w-[14ch] text-[clamp(2.6rem,6vw,5.2rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
            />

            <Reveal delay={0.1}>
              <p className="mt-8 max-w-[44ch] text-[clamp(1.1rem,2vw,1.6rem)] font-light leading-snug text-white/80">
                Have a question or a project in mind? Reach out via email or send me a message and
                let’s talk about your needs.
              </p>
              <div className="mt-10">
                <Button to="/contact" variant="lime">
                  Let’s Talk
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <a
                href={`mailto:${site.email}`}
                className="mt-16 block break-all text-[clamp(1.6rem,5.4vw,5rem)] font-bold leading-tight tracking-[-0.02em] underline decoration-1 underline-offset-[0.14em] transition-colors hover:text-lime md:mt-24"
              >
                {site.email}
              </a>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-2 border-t border-white/15 pt-6 text-sm text-white/55 md:mt-28 md:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>{site.title}</p>
        </div>
      </div>
    </footer>
  )
}
