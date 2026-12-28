import { motion } from 'motion/react'

export default function Section({ id, title, children }) {
  return (
    <motion.section
      id={id}
      className="scroll-mt-24 border-t border-ink/15 py-16"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold">{title}</h2>
        <motion.div
          className="mt-2 h-1 w-20 origin-left rounded-full bg-accent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
      </div>
      {children}
    </motion.section>
  )
}