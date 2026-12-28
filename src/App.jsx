import { useCallback, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll } from 'motion/react'
import Loader from './components/Loader'
import CursorGlow from './components/CursorGlow'
import Marquee from './components/Marquee'
import Navbar from './layout/Navbar'
import Footer from './layout/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Contact from './sections/Contact'

export default function App() {
  const [loading, setLoading] = useState(true)
  const done = useCallback(() => setLoading(false), [])
  const { scrollYProgress } = useScroll()

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && <Loader key="loader" onDone={done} />}
      </AnimatePresence>

      {!loading && (
        <>
          <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-30 h-1 origin-left bg-accent" />
          <CursorGlow />
          <Navbar />
          <main className="mx-auto max-w-5xl px-5">
            <Hero />
            <Marquee />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </MotionConfig>
  )
}