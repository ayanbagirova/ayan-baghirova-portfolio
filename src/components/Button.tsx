import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'dark' | 'lime'

interface ButtonProps {
  children: ReactNode
  variant?: Variant
  /** Internal route */
  to?: string
  /** External link */
  href?: string
  onClick?: () => void
  className?: string
}

const styles: Record<Variant, string> = {
  dark: 'bg-ink text-white',
  lime: 'bg-lime text-ink',
}

const base =
  'group inline-flex items-center gap-3 rounded-xl px-5 py-3 text-[15px] font-normal transition-colors'

/** Arrow-button used by the navbar, hero, footer and contact CTAs. */
export default function Button({
  children,
  variant = 'dark',
  to,
  href,
  onClick,
  className = '',
}: ButtonProps) {
  const cls = `${base} ${styles[variant]} ${className}`
  const content = (
    <>
      {children}
      <ArrowUpRight
        size={18}
        strokeWidth={1.5}
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden
      />
    </>
  )
  const motionProps = { whileHover: { scale: 1.03 }, whileTap: { scale: 0.98 } }

  if (to) {
    return (
      <motion.span className="inline-block" {...motionProps}>
        <Link to={to} className={cls}>
          {content}
        </Link>
      </motion.span>
    )
  }
  if (href) {
    return (
      <motion.span className="inline-block" {...motionProps}>
        <a href={href} target="_blank" rel="noreferrer noopener" className={cls}>
          {content}
        </a>
      </motion.span>
    )
  }
  return (
    <motion.button type="button" onClick={onClick} className={cls} {...motionProps}>
      {content}
    </motion.button>
  )
}
