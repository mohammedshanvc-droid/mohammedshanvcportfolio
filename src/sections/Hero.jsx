import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import Reveal from '../components/Reveal'
import Typing from '../components/Typing'
import { profile } from '../data/content'

const roles = ['Full Stack Developer', 'Python Developer', 'React Developer']

const rise = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay },
})

const press = { whileHover: { scale: 1.05, y: -3 }, whileTap: { scale: 0.95 } }

export default function Hero() {
  const { scrollY } = useScroll()
  const fade = useTransform(scrollY, [0, 500], [1, 0])
  const lift = useTransform(scrollY, [0, 500], [0, 100])
  const reduce = useReducedMotion()

  return (
    <motion.section id="top" style={reduce ? {} : { opacity: fade, y: lift }} className="relative py-28">
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-10 top-10 -z-10 size-64 rounded-full bg-accent/15 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-0 right-1/3 -z-10 size-56 rounded-full bg-teal-500/15 blur-3xl"
      />

      <h1 aria-label={profile.name} className="text-5xl font-extrabold md:text-7xl">
        <Reveal text={profile.name} />
      </h1>
      <p className="mt-3 min-h-8 text-2xl text-accent"><Typing words={roles} /></p>
      <motion.p {...rise(0.3)} className="mt-4 max-w-xl">{profile.intro}</motion.p>
      <motion.div {...rise(0.45)} className="mt-8 flex gap-4">
        <motion.a {...press} href="#projects" className="rounded-full bg-accent px-6 py-3 text-paper">View Projects</motion.a>
        <motion.a {...press} href={profile.resume} download className="rounded-full border border-ink px-6 py-3">Resume</motion.a>
      </motion.div>
    </motion.section>
  )
}