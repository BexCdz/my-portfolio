import { useState } from 'react'
import { profile } from '../data'
import { ArrowRightIcon } from './Icons'
import Reveal from './Reveal'
import Section from './Section'

const inputClass =
  'mt-2 w-full border-0 border-b border-line bg-transparent px-0 py-3 text-ink placeholder:text-mist/50 transition-colors duration-300 focus:border-accent focus:ring-0 focus:outline-none'

const FORM_NAME = 'contact'

// Opens the visitor's email app with the message pre-filled
function openMailApp(data) {
  const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`)
  const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`)
  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
}

export default function Contact() {
  const [status, setStatus] = useState({ state: 'idle', text: '' })

  // On Netlify, this posts to Netlify Forms and the message lands in your inbox
  // (turn on email notifications in Netlify: Site configuration > Forms).
  // Anywhere else (e.g. the local dev server) it falls back to the email app.
  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setStatus({ state: 'sending', text: 'Sending…' })
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus({ state: 'sent', text: 'Thank you! Your message is on its way. I’ll get back to you soon.' })
    } catch {
      openMailApp(data)
      setStatus({ state: 'idle', text: 'Opening your email app…' })
    }
  }

  const links = [
    { label: 'Email', href: `mailto:${profile.email}`, text: profile.email, external: false },
    { label: 'LinkedIn', href: profile.linkedin, text: profile.name, external: true },
    { label: 'GitHub', href: profile.github, text: profile.github.replace('https://', ''), external: true },
  ]

  return (
    <Section
      id="contact"
      number="05"
      label="Contact"
      title={<>Let&apos;s work <em className="text-gradient">together</em></>}
      intro="Whether you're hiring, need a website, or just want to say hello, I'd love to hear from you."
    >
      <Reveal className="grid gap-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="mb-8 flex items-center gap-4">
            <div className="rounded-full bg-gradient-to-br from-accent to-lavender p-[2px]">
              <img
                src={profile.contactPhoto}
                alt={`${profile.name}, smiling, sitting on old stone steps`}
                className="h-20 w-20 rounded-full border-2 border-abyss object-cover object-top"
              />
            </div>
            <div>
              <p className="font-serif text-2xl">{profile.firstName}</p>
              <p className="text-sm text-mist">{profile.role}</p>
            </div>
          </div>
          <ul aria-label="Other ways to reach me">
            {links.map((l) => (
              <li key={l.label} className="border-t border-line py-5">
                <p className="text-sm text-mist">{l.label}</p>
                <a
                  href={l.href}
                  target={l.external ? '_blank' : undefined}
                  rel={l.external ? 'noreferrer' : undefined}
                  className="link-underline mt-1 inline-block break-all pb-0.5 text-ink hover:text-accent"
                >
                  {l.text}
                  {l.external && <span className="sr-only"> (opens in new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form
          name={FORM_NAME}
          method="POST"
          data-netlify="true"
          netlify-honeypot="company"
          onSubmit={handleSubmit}
          className="space-y-8 md:col-span-8"
        >
          <input type="hidden" name="form-name" value={FORM_NAME} />
          {/* Spam trap: hidden from people, bots fill it in */}
          <p className="hidden" aria-hidden="true">
            <label>
              Company <input name="company" tabIndex={-1} autoComplete="off" />
            </label>
          </p>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="text-sm text-mist">Name</label>
              <input id="name" name="name" type="text" required autoComplete="name" className={inputClass} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" className="text-sm text-mist">Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} placeholder="you@company.com" />
            </div>
          </div>
          <div>
            <label htmlFor="message" className="text-sm text-mist">Message</label>
            <textarea id="message" name="message" rows={4} required className={`${inputClass} resize-y`} placeholder="Tell me about your project or role…" />
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="submit"
              disabled={status.state === 'sending'}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-abyss disabled:opacity-60"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-accent to-lavender transition-transform duration-500 ease-out group-hover:translate-x-0" />
              <span className="relative">{status.state === 'sending' ? 'Sending…' : 'Send Message'}</span>
              <ArrowRightIcon width={16} height={16} className="relative transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <p role="status" aria-live="polite" className="text-sm text-accent">
              {status.state !== 'sending' && status.text}
            </p>
          </div>
        </form>
      </Reveal>
    </Section>
  )
}
