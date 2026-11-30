import { useEffect, useState } from 'react'
import { analyticsEnabled, getConsent, setConsent } from '../analytics'
import { useLang } from '../i18n'

// Asks for consent before Google Analytics runs. Hidden if no GA ID is set.
// Re-open it from anywhere with: window.dispatchEvent(new Event('open-cookie-settings'))
export default function CookieBanner() {
  const { t } = useLang()
  const [open, setOpen] = useState(() => analyticsEnabled && !getConsent())

  useEffect(() => {
    const reopen = () => setOpen(true)
    window.addEventListener('open-cookie-settings', reopen)
    return () => window.removeEventListener('open-cookie-settings', reopen)
  }, [])

  if (!analyticsEnabled || !open) return null

  const choose = (value) => {
    setConsent(value)
    setOpen(false)
  }

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={t.cookies.title}
      className="fixed inset-x-4 bottom-4 z-[55] mx-auto max-w-xl rounded-2xl border border-line bg-surface/95 p-5 shadow-2xl shadow-black/50 backdrop-blur sm:inset-x-6"
    >
      <p className="font-serif text-xl">{t.cookies.title}</p>
      <p className="mt-2 text-sm leading-relaxed text-mist">
        {t.cookies.text}{' '}
        <a href="/privacy.html" className="underline decoration-accent/60 underline-offset-2 hover:text-ink">{t.privacy}</a>
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => choose('granted')}
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-abyss transition-colors hover:bg-accent"
        >
          {t.cookies.accept}
        </button>
        <button
          type="button"
          onClick={() => choose('denied')}
          className="rounded-full border border-line px-5 py-2.5 text-sm text-ink transition-colors hover:border-ink"
        >
          {t.cookies.reject}
        </button>
      </div>
    </div>
  )
}
