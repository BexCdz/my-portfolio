import { useState } from 'react'
import { track } from '../analytics'
import { useData, useLang, useWhatsAppLink } from '../i18n'
import { ArrowRightIcon } from './Icons'
import Reveal from './Reveal'
import Section from './Section'

const FORM_NAME = 'contact'

const field =
  'mt-2 w-full rounded-xl border border-line bg-abyss/60 px-4 py-3 text-ink placeholder:text-mist/50 transition-colors duration-300 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25'

// Opens the visitor's email app with the message pre-filled (used when Netlify Forms isn't available)
function openMailApp(email, data) {
  const subject = encodeURIComponent(`Website enquiry from ${data.get('name')}`)
  const lines = [data.get('message'), '', data.get('name'), data.get('email'), data.get('business'), data.get('need')]
  window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`
}

function ContactForm() {
  const { profile } = useData()
  const { t, lang } = useLang()
  const f = t.form
  const [status, setStatus] = useState({ state: 'idle', text: '' })

  // On Netlify, this posts to Netlify Forms and the message is emailed to you
  // (Netlify: Site configuration > Forms > Form notifications > add your email).
  // Anywhere else (e.g. your computer) it falls back to the visitor's email app.
  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setStatus({ state: 'sending', text: f.sending })
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      })
      if (!res.ok) throw new Error(String(res.status))
      // Go to the "message received" page (Google counts the visit there as a conversion)
      sessionStorage.setItem('lead-sent', data.get('need') || '')
      window.location.href = `/thank-you.html?lang=${lang}`
    } catch {
      openMailApp(profile.email, data)
      setStatus({ state: 'idle', text: f.fallback })
    }
  }


  return (
    <form
      name={FORM_NAME}
      method="POST"
      data-netlify="true"
      netlify-honeypot="company"
      onSubmit={onSubmit}
      className="space-y-5 rounded-2xl border border-line bg-white/[0.02] p-6 sm:p-8"
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <input type="hidden" name="language" value={lang} />
      {/* Spam trap: hidden from people, bots fill it in */}
      <p className="hidden" aria-hidden="true">
        <label>
          Company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <p className="font-serif text-2xl">{f.title}</p>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm text-mist">
          {f.name}
          <input name="name" type="text" required autoComplete="name" className={field} />
        </label>
        <label className="block text-sm text-mist">
          {f.email}
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm text-mist">
          {f.business}
          <input name="business" type="text" autoComplete="organization" className={field} />
        </label>
        <label className="block text-sm text-mist">
          {f.need}
          <select name="need" defaultValue="" className={`${field} appearance-none`}>
            <option value="" disabled>
              —
            </option>
            {f.needs.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block text-sm text-mist">
        {f.message}
        <textarea name="message" rows={4} required placeholder={f.messagePlaceholder} className={`${field} resize-y`} />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="text-xs text-mist">{f.privacy}</p>
        <button
          type="submit"
          disabled={status.state === 'sending'}
          className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-abyss disabled:opacity-60"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-accent to-lavender transition-transform duration-500 ease-out group-hover:translate-x-0" />
          <span className="relative">{status.state === 'sending' ? f.sending : f.send}</span>
          <ArrowRightIcon width={16} height={16} className="relative transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
      <p role="status" aria-live="polite" className="text-sm text-accent">
        {status.state === 'idle' && status.text}
      </p>
    </form>
  )
}

export default function Contact() {
  const { profile } = useData()
  const { t } = useLang()
  const whatsapp = useWhatsAppLink()
  const links = [
    ...(whatsapp
      ? [{ label: 'WhatsApp', href: whatsapp, text: t.contact.whatsappText, note: t.contact.whatsappNote, external: true, event: 'contact_whatsapp' }]
      : []),
    { label: t.contact.email, href: `mailto:${profile.email}`, text: profile.email, external: false, event: 'contact_email' },
    { label: 'LinkedIn', href: profile.linkedin, text: profile.name, external: true },
    { label: 'GitHub', href: profile.github, text: profile.github.replace('https://', ''), external: true },
  ]

  return (
    <Section
      id="contact"
      number="06"
      label={t.contact.label}
      title={<>{t.contact.title[0]} <em className="text-gradient">{t.contact.title[1]}</em></>}
      intro={t.contact.intro}
    >
      <Reveal className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-5">
            <div className="shrink-0 rounded-full bg-gradient-to-br from-accent to-lavender p-[2px]">
              <img
                src={profile.contactPhoto}
                alt={`${profile.name}, ${t.contact.photoAlt}`}
                className="h-24 w-24 rounded-full border-2 border-abyss object-cover object-top"
              />
            </div>
            <div>
              <p className="font-serif text-3xl">{profile.firstName}</p>
              <p className="text-sm text-mist">{profile.role}</p>
              <p className="mt-1 text-sm text-mist">{profile.location}</p>
            </div>
          </div>

          <ul className="mt-8" aria-label={t.contact.reach}>
            {links.map((l) => (
              <li key={l.label} className="border-t border-line last:border-b">
                <a
                  href={l.href}
                  target={l.external ? '_blank' : undefined}
                  rel={l.external ? 'noreferrer' : undefined}
                  onClick={l.event ? () => track(l.event, { location: "contact" }) : undefined}
                  className="group flex items-center justify-between gap-6 py-5"
                >
                  <span className="min-w-0">
                    <span className="block text-sm text-mist">{l.label}</span>
                    <span className="mt-1 block truncate font-serif text-xl text-ink transition-colors duration-300 group-hover:text-accent sm:text-2xl">
                      {l.text}
                    </span>
                    {l.note && <span className="mt-1 block text-sm text-mist">{l.note}</span>}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-mist transition-all duration-300 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-accent group-hover:to-lavender group-hover:text-abyss"
                  >
                    <ArrowRightIcon
                      width={15}
                      height={15}
                      className={`transition-transform duration-300 ${l.external ? '-rotate-45' : ''} group-hover:translate-x-0.5`}
                    />
                  </span>
                  {l.external && <span className="sr-only"> {t.projects.newTab}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </Reveal>
    </Section>
  )
}
