/* eslint-disable react-refresh/only-export-components */
// "Message received" page, shown after the contact form is sent.
// Give its address (https://your-domain/thank-you.html) to Google as the conversion page.
import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { initAnalytics, track } from './analytics'
import { LanguageProvider, useData, useLang } from './i18n.jsx'
import { ArrowRightIcon } from './components/Icons'

const copy = {
  en: {
    title: 'Message received',
    heading: ['Thank you,', 'message received!'],
    text: 'Thanks for getting in touch. I’ve got your message and I’ll reply by email as soon as I can.',
    next: 'In the meantime, feel free to have a look at my work.',
    home: 'Back to the website',
    work: 'See my work',
  },
  es: {
    title: 'Mensaje recibido',
    heading: ['¡Gracias,', 'mensaje recibido!'],
    text: 'Gracias por escribirme. He recibido tu mensaje y te responderé por correo lo antes posible.',
    next: 'Mientras tanto, puedes echar un vistazo a mis trabajos.',
    home: 'Volver a la web',
    work: 'Ver mis trabajos',
  },
}

function ThankYou() {
  const { lang } = useLang()
  const { profile } = useData()
  const c = copy[lang]

  useEffect(() => {
    document.title = `${c.title} | ${profile.shortName}`
  }, [c.title, profile.shortName])

  // Count the lead once, only when arriving here from the contact form
  useEffect(() => {
    const need = sessionStorage.getItem('lead-sent')
    if (need !== null) {
      track('generate_lead', { method: 'contact_form', need: need || 'not set', language: lang })
      sessionStorage.removeItem('lead-sent')
    }
  }, [lang])

  return (
    <main className="relative isolate flex min-h-screen items-center overflow-hidden px-6 py-20">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="aurora-blob -top-32 -left-20 h-[28rem] w-[28rem] bg-accent" />
        <div className="aurora-blob -right-24 bottom-0 h-[26rem] w-[26rem] bg-lavender" style={{ animationDelay: '-8s' }} />
        <div className="grain absolute inset-0" />
      </div>

      <div className="mx-auto w-full max-w-2xl text-center">
        <div className="fade-in mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-accent to-lavender p-[2px]">
          <img
            src={profile.avatar}
            alt=""
            width="80"
            height="80"
            className="h-full w-full rounded-full border-2 border-abyss object-cover"
          />
        </div>

        <h1 className="fade-in mt-10 font-serif text-5xl leading-tight sm:text-6xl" style={{ animationDelay: '150ms' }}>
          {c.heading[0]} <em className="text-gradient">{c.heading[1]}</em>
        </h1>
        <p className="fade-in mx-auto mt-6 max-w-lg text-lg leading-relaxed text-mist" style={{ animationDelay: '300ms' }}>
          {c.text}
        </p>
        <p className="fade-in mt-3 text-mist" style={{ animationDelay: '400ms' }}>
          {c.next}
        </p>

        <div className="fade-in mt-10 flex flex-wrap items-center justify-center gap-6" style={{ animationDelay: '550ms' }}>
          <a
            href="/#projects"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-abyss"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-accent to-lavender transition-transform duration-500 ease-out group-hover:translate-x-0" />
            <span className="relative">{c.work}</span>
            <ArrowRightIcon width={16} height={16} className="relative transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a href="/" className="link-underline pb-1 text-sm text-ink">
            {c.home}
          </a>
        </div>
      </div>
    </main>
  )
}

initAnalytics()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguageProvider>
      <ThankYou />
    </LanguageProvider>
  </StrictMode>,
)
