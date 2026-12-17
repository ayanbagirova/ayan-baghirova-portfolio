import { motion, useAnimationFrame, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const SIZE = 14
const CLICKABLE = 'a, button, [role="button"], input, textarea, select, label, summary, [data-cursor]'

/**
 * Small yellow dot that trails the pointer with a spring delay.
 * It stretches and rotates toward its direction of travel, and grows on
 * clickable elements. Purely decorative: pointer-events are disabled and the
 * native cursor stays visible, so clicking and text selection are unaffected.
 * Not rendered on touch / coarse-pointer devices.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const lastAngle = useRef(0)

  const targetX = useMotionValue(-100)
  const targetY = useMotionValue(-100)
  const x = useSpring(targetX, { stiffness: 220, damping: 22, mass: 0.6 })
  const y = useSpring(targetY, { stiffness: 220, damping: 22, mass: 0.6 })

  const hover = useSpring(1, { stiffness: 300, damping: 24 })
  const rotate = useMotionValue(0)
  const scaleX = useMotionValue(1)
  const scaleY = useMotionValue(1)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px)')
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const onMove = (e: MouseEvent) => {
      targetX.set(e.clientX - SIZE / 2)
      targetY.set(e.clientY - SIZE / 2)
      setVisible(true)
    }
    const onOver = (e: MouseEvent) => {
      const el = e.target as Element | null
      hover.set(el?.closest(CLICKABLE) ? 1.9 : 1)
    }
    const onLeave = () => setVisible(false)
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [enabled, targetX, targetY, hover])

  // Stretch + rotate along the direction of travel, relaxing when it settles.
  useAnimationFrame(() => {
    if (!enabled) return
    const vx = x.getVelocity()
    const vy = y.getVelocity()
    const speed = Math.hypot(vx, vy)
    if (speed > 40) lastAngle.current = (Math.atan2(vy, vx) * 180) / Math.PI
    const stretch = Math.min(speed / 2600, 0.35)
    rotate.set(lastAngle.current)
    scaleX.set((1 + stretch) * hover.get())
    scaleY.set((1 - stretch * 0.5) * hover.get())
  })

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full bg-cursor"
      style={{
        width: SIZE,
        height: SIZE,
        x,
        y,
        rotate,
        scaleX,
        scaleY,
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.25s',
      }}
    />
  )
}
