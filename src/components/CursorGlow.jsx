import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react'

export default function CursorGlow() {
  const x = useMotionValue(-500)
  const y = useMotionValue(-500)
  const smoothX = useSpring(x, { stiffness: 120, damping: 20 })
  const smoothY = useSpring(y, { stiffness: 120, damping: 20 })
  const reduce = useReducedMotion()

  useEffect(() => {
    function move(e) {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX - 150)
      y.set(e.clientY - 150)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  if (reduce) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed left-0 top-0 z-30 size-[300px] rounded-full bg-accent/10 blur-3xl"
    />
  )
}