import { motion } from 'motion/react'

export default function Reveal({ text }) {
  return text.split(' ').map((word, i) => (
    <span key={i} aria-hidden="true" className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom">
      <motion.span className="inline-block" initial={{ y: '110%' }} animate={{ y: 0 }}
        transition={{ duration: 0.7, delay: i * 0.15 }}>
        {word}
      </motion.span>
    </span>
  ))
}