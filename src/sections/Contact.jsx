
import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiMail, FiMapPin } from 'react-icons/fi'
import Section from '../components/Section'
import { profile } from '../data/content'

const SERVICE_ID = 'shan@7510847452'
const TEMPLATE_ID = 'template_ph92pxl'
const PUBLIC_KEY = '_Ej9XwLsuWuQ_pBrL'

const card = 'flex items-center gap-4 rounded-xl border border-ink/10 bg-ink/5 p-4'
const link = `${card} transition hover:-translate-y-1 hover:border-accent`
const field = 'mt-1 w-full rounded-lg border border-ink/20 bg-paper/60 p-3 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30'

export default function Contact() {
  const [status, setStatus] = useState('')

  async function send(e) {
    e.preventDefault()

    const form = e.target
    setStatus('sending')

    try {
      await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        form,
        { publicKey: PUBLIC_KEY }
      )

      form.reset()
      setStatus('sent')
    } catch (error) {
      console.error('EmailJS error:', error)
      setStatus('error')
    }
  }

  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-10 md:grid-cols-5">
        <div className="space-y-3 md:col-span-2">
          <p className="mb-5">
            I'm open to internships and entry-level developer roles. Send me a message.
          </p>

          <a href={`mailto:${profile.email}`} className={link}>
            <FiMail size={22} className="shrink-0 text-accent" />
            <span className="min-w-0 break-all text-sm">{profile.email}</span>
          </a>

          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={link}>
            <FaLinkedin size={22} className="text-accent" />
            LinkedIn
          </a>

          <a href={profile.github} target="_blank" rel="noreferrer" className={link}>
            <FaGithub size={22} className="text-accent" />
            GitHub
          </a>

          <div className={card}>
            <FiMapPin size={22} className="text-accent" />
            Perinthalmanna, Kerala
          </div>
        </div>

        <form
          onSubmit={send}
          className="space-y-4 rounded-2xl border border-ink/10 bg-ink/5 p-6 md:col-span-3"
        >
          <label className="block text-sm">
            Your name
            <input name="name" required className={field} />
          </label>

          <label className="block text-sm">
            Your email
            <input name="email" type="email" required className={field} />
          </label>

          <label className="block text-sm">
            Subject
            <input name="subject" required className={field} />
          </label>

          <label className="block text-sm">
            Message
            <textarea name="message" required rows="5" className={`${field} resize-none`} />
          </label>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full rounded-lg bg-accent p-3 font-semibold text-paper transition hover:brightness-110 disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending...' : 'Send message'}
          </button>

          <p role="status" className="text-sm">
            {status === 'sent' && 'Message sent successfully! Thank you.'}
            {status === 'error' && `Could not send. Please email ${profile.email}.`}
          </p>
        </form>
      </div>
    </Section>
  )
}
