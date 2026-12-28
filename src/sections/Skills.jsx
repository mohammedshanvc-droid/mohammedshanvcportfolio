import { motion } from 'motion/react'
import Section from '../components/Section'
import { skills } from '../data/content'

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-5 md:grid-cols-3">
        {Object.entries(skills).map(([group, names], i) => (
          <motion.div
            key={group}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="rounded-xl border border-ink/10 bg-ink/5 p-6"
          >
            <h3 className="mb-4 border-b border-ink/10 pb-3 text-lg font-bold text-accent">
              {group}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {names.map((name) => (
                <li key={name} className="rounded-md bg-ink/10 px-3 py-1.5 text-sm">
                  {name}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}