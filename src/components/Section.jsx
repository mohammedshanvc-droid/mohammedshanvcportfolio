import { motion } from 'motion/react'

export default function Section({ id, title, children }) {
  return (
    <motion.section
      id={id}
      className="scroll-mt-20 border-t border-ink/15 py-16"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="mb-8 text-3xl font-bold">{title}</h2>
      {children}
    </motion.section>
  )
}