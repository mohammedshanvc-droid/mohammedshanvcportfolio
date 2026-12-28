import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import Section from '../components/Section'
import { projects } from '../data/content'

const total = projects.length

export default function Projects() {
  const [active, setActive] = useState(0)
  const go = (step) => setActive((i) => (i + step + total) % total)
  const current = projects[active]
  const button = 'rounded-full border border-ink/30 p-3 transition hover:bg-accent hover:text-paper'

  useEffect(() => {
    function onKey(e) {
      // leave the arrows alone while typing in the contact form
      if (e.target.closest('input, textarea')) return
      // keep browser shortcuts such as Alt + Left working
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <Section id="projects" title="Projects">
      <motion.div
        className="relative aspect-[12/5] touch-pan-y overflow-hidden md:aspect-[10/3]"
        style={{ perspective: 1200 }}
        onPanEnd={(e, info) => {
          if (info.offset.x < -50) go(1)
          if (info.offset.x > 50) go(-1)
        }}
      >
        {projects.map((p, i) => {
          let position = (i - active + total) % total
          if (position > total / 2) position -= total
          const distance = Math.abs(position)

          return (
            <motion.div
              key={p.title}
              onClick={() => setActive(i)}
              initial={false}
              animate={{
                x: `${position * 74}%`,
                rotateY: position * -35,
                scale: distance === 0 ? 1 : 0.7,
                opacity: distance > 1 ? 0 : 1,
                filter: distance === 0 ? 'brightness(1)' : 'brightness(0.45)',
              }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              style={{ zIndex: 10 - distance, pointerEvents: distance > 1 ? 'none' : 'auto' }}
              className="group absolute left-[15%] top-0 aspect-video w-[70%] cursor-pointer overflow-hidden rounded-xl bg-slate-800 md:left-1/4 md:w-1/2"
            >
              <img
                src={p.image}
                alt={`Screenshot of ${p.title}`}
                draggable="false"
                className="size-full object-cover object-top transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black to-transparent p-3 pt-10 text-white md:p-5 md:pt-16">
                <h3 className="text-sm font-bold md:text-xl">{p.title}</h3>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      <motion.div
        key={current.title}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto mt-6 min-h-32 max-w-xl text-center"
      >
        <p>{current.problem}</p>
        <p className="mt-2 text-sm opacity-70">{current.tech.join(', ')}</p>
        <div className="mt-3 flex justify-center gap-5 text-accent underline">
          {current.live && <a href={current.live} target="_blank" rel="noreferrer">Live site</a>}
          {current.code && <a href={current.code} target="_blank" rel="noreferrer">GitHub code</a>}
        </div>
      </motion.div>

      <div className="mt-4 flex justify-center gap-3">
        <button onClick={() => go(-1)} className={button} aria-label="Previous project"><FiArrowLeft /></button>
        <button onClick={() => go(1)} className={button} aria-label="Next project"><FiArrowRight /></button>
      </div>
    </Section>
  )
}