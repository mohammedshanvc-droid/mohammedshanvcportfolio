import { motion } from 'motion/react'
import { skills } from '../data/content'

const names = Object.values(skills).flat()

export default function Marquee() {
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-ink/10 py-4">
      <motion.div
        className="flex w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
      >
        {[...names, ...names].map((name, i) => (
          <span key={i} className="whitespace-nowrap px-6 text-lg font-bold opacity-70">
            {name} <span className="ml-10 text-accent">•</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}