import { motion } from 'motion/react'
import Tilt from './Tilt'

export default function ProjectCard({ title, problem, tech, image, live, code, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.15 }}
      className="group"
    >
      <Tilt>
        <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-ink/10">
          {image ? (
            <img src={image} alt={`Screenshot of ${title}`}
              className="size-full object-cover transition duration-500 group-hover:scale-110" />
          ) : (
            <div className="grid size-full place-items-center p-4 text-center text-2xl font-extrabold">
              {title}
            </div>
          )}
        </div>
      </Tilt>

      <h3 className="mt-4 text-xl font-bold">{title}</h3>
      <p className="my-2">{problem}</p>
      <p className="text-sm opacity-70">{tech.join(', ')}</p>
      <div className="mt-3 flex gap-5 text-accent underline">
        {live && <a href={live} target="_blank" rel="noreferrer">Live site</a>}
        {code && <a href={code} target="_blank" rel="noreferrer">GitHub code</a>}
      </div>
    </motion.article>
  )
}