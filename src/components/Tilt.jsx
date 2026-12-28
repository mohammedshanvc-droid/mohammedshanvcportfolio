import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react'

export default function Tilt({ children }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(x)
  const rotateY = useSpring(y)
  const reduce = useReducedMotion()

  function move(e) {
    if (reduce) return
    const box = e.currentTarget.getBoundingClientRect()
    x.set((0.5 - (e.clientY - box.top) / box.height) * 14)
    y.set(((e.clientX - box.left) / box.width - 0.5) * 14)
  }

  return (
    <div onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0) }}>
      <motion.div style={{ rotateX, rotateY, transformPerspective: 800 }}>{children}</motion.div>
    </div>
  )
}