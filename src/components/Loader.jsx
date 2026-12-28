import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { profile } from '../data/content'

export default function Loader({ onDone }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (count === 100) {
      const timer = setTimeout(onDone, 300)
      return () => clearTimeout(timer)
    }
    const timer = setTimeout(() => setCount(count + 2), 30)
    return () => clearTimeout(timer)
  }, [count, onDone])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-paper"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      <p className="text-3xl font-extrabold">{profile.name}</p>
      <div className="h-1 w-56 bg-ink/15">
        <div className="h-full bg-accent" style={{ width: `${count}%` }} />
      </div>
      <p className="tabular-nums">{count}%</p>
    </motion.div>
  )
}