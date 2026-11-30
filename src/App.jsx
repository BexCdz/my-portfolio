import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import ScrollProgress from './components/ScrollProgress'
import Services from './components/Services'
import Skills from './components/Skills'
import WhatsAppButton from './components/WhatsAppButton'
import CookieBanner from './components/CookieBanner'
import { analyticsEnabled } from './analytics'
import { useData, useLang } from './i18n'

const year = new Date().getFullYear()

export default function App() {
  const { t } = useLang()
  const { profile } = useData()
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2 focus:text-sm focus:text-abyss"
      >
        {t.skip}
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <Services />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="border-t border-line py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-sm text-mist sm:flex-row">
          <p>© {year} {profile.name}</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="/privacy.html" className="link-underline pb-0.5 hover:text-ink">{t.privacy}</a>
            {analyticsEnabled && (
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event('open-cookie-settings'))}
                className="link-underline pb-0.5 hover:text-ink"
              >
                {t.cookies.settings}
              </button>
            )}
            <a href="#top" className="link-underline pb-0.5 hover:text-ink">{t.backToTop}</a>
          </div>
        </div>
      </footer>
      <WhatsAppButton />
      <CookieBanner />
    </>
  )
}
