import { motion } from 'motion/react'
import Section from '../components/Section'
import { experience, education, certificates } from '../data/content'

function Timeline({ items }) {
  return (
    <ul className="space-y-4 border-l-2 border-accent pl-6">
      {items.map((e, i) => (
        <motion.li
          key={e.title}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="rounded-xl border border-ink/10 bg-ink/5 p-4 transition-colors hover:border-accent"
        >
          <strong>{e.title}</strong>
          <p>{e.place}</p>
          <p className="text-sm opacity-70">{e.date}</p>
        </motion.li>
      ))}
    </ul>
  )
}

export default function Experience() {
  return (
    <>
      <Section id="experience" title="Experience">
        <Timeline items={experience} />
      </Section>
      <Section id="education" title="Education">
        <Timeline items={education} />
      </Section>
      <Section id="certificates" title="Certificates">
        <Timeline items={certificates} />
      </Section>
    </>
  )
}