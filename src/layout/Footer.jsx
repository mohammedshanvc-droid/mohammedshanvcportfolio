import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="flex justify-center gap-5 border-t border-ink/15 py-8">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      {profile.github && <a href={profile.github} aria-label="GitHub"><FaGithub size={22} /></a>}
      {profile.linkedin && <a href={profile.linkedin} aria-label="LinkedIn"><FaLinkedin size={22} /></a>}
    </footer>
  )
}