import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { FiMenu, FiX } from 'react-icons/fi'

const links = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Certificates', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    function onScroll() {
      let current = ''
      links.forEach((l) => {
        const section = document.getElementById(l.toLowerCase())
        if (section && section.getBoundingClientRect().top < window.innerHeight / 3) current = l
      })
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2
      setActive(atBottom ? 'Contact' : current)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="sticky top-3 z-20 flex justify-center px-3"
    >
      <nav className="w-full rounded-3xl border border-ink/15 bg-paper/80 p-2 shadow-lg backdrop-blur md:w-auto">
        <div className="flex items-center justify-between gap-4">
          <a href="#top" className="px-3 font-extrabold text-accent">MS</a>

          <ul className="hidden md:flex">
            {links.map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="relative block rounded-full px-3 py-2 text-sm transition-colors hover:text-accent">
                  {active === l && (
                    <motion.span layoutId="nav-highlight" className="absolute inset-0 rounded-full bg-ink/10" />
                  )}
                  <span className="relative">{l}</span>
                </a>
              </li>
            ))}
          </ul>

          <button className="px-3 py-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>

        {open && (
          <ul className="flex flex-col gap-3 p-3 md:hidden">
            {links.map((l) => (
              <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a></li>
            ))}
          </ul>
        )}
      </nav>
    </motion.header>
  )
}