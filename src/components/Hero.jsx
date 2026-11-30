import { useEffect, useRef, useState } from 'react'
import { profile } from '../data'
import { ArrowRightIcon } from './Icons'
import { hasFinePointer, useReducedMotion } from './motion'

const highlights = [
  'Websites for local businesses',
  'Mobile-friendly & fast',
  'Based near Barcelona',
  'SheCodes Front-End graduate',
]

const audiences = ['cafés & restaurants', 'shops & boutiques', 'studios & salons', 'local services', 'anyone with an idea']

const headline = [
  { text: 'Beautiful' },
  { text: 'websites' },
  { text: 'for' },
  { text: 'local' },
  { text: 'businesses,' },
  { text: 'built' },
  { text: 'with' },
  { text: 'care.', accent: true },
]

function FloatingCards() {
  const layer = (depth) => ({
    transform: `translate3d(calc(var(--px, 0) * ${depth}px), calc(var(--py, 0) * ${depth}px), 0)`,
    transition: 'transform 0.4s ease-out',
  })
  return (
    <div aria-hidden="true" className="relative hidden h-[460px] lg:block">
      {/* Palette card */}
      <div className="absolute top-4 right-6 w-60" style={layer(18)}>
        <div className="glass float rounded-2xl p-5" style={{ animationDelay: '0s' }}>
          <p className="text-xs tracking-widest text-mist uppercase">Brand palette</p>
          <div className="mt-4 flex gap-2">
            {['#9D3E1A', '#FFB59C', '#536252', '#FCF9F4'].map((c) => (
              <span key={c} className="h-10 w-10 rounded-full border border-white/10" style={{ background: c }} />
            ))}
          </div>
          <p className="mt-3 font-mono text-[11px] text-mist">Terracotta · Sage · Sand</p>
        </div>
      </div>

      {/* Typography card */}
      <div className="absolute top-40 left-0 w-56" style={layer(30)}>
        <div className="glass float rounded-2xl p-5" style={{ animationDelay: '-2.5s' }}>
          <p className="text-xs tracking-widest text-mist uppercase">Type</p>
          <p className="mt-2 font-serif text-6xl leading-none">
            A<span className="text-gradient italic">a</span>
          </p>
          <p className="mt-3 text-xs text-mist">Headlines with character</p>
        </div>
      </div>

      {/* Component card */}
      <div className="absolute right-0 bottom-6 w-64" style={layer(12)}>
        <div className="glass float rounded-2xl p-5" style={{ animationDelay: '-4.5s' }}>
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400" /> Open today
            </p>
            <p className="text-xs text-mist">09:00 – 19:00</p>
          </div>
          <div className="mt-4 flex gap-2 text-[11px] text-mist">
            <span className="rounded-full border border-white/10 px-2.5 py-1">Menu</span>
            <span className="rounded-full border border-white/10 px-2.5 py-1">Find us</span>
            <span className="rounded-full border border-white/10 px-2.5 py-1">Mobile ✓</span>
          </div>
          <div className="mt-4 rounded-full bg-gradient-to-r from-accent to-lavender py-2 text-center text-xs font-medium text-abyss">Book via WhatsApp</div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const sectionRef = useRef(null)
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)

  // Cycle the audience word
  useEffect(() => {
    if (reduced) return
    const id = setInterval(() => setIndex((i) => (i + 1) % audiences.length), 2400)
    return () => clearInterval(id)
  }, [reduced])

  // Cursor spotlight + parallax (mouse/trackpad only)
  useEffect(() => {
    const el = sectionRef.current
    if (!el || reduced || !hasFinePointer()) return
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      el.style.setProperty('--x', `${x}px`)
      el.style.setProperty('--y', `${y}px`)
      el.style.setProperty('--px', ((x / r.width) * 2 - 1).toFixed(3))
      el.style.setProperty('--py', ((y / r.height) * 2 - 1).toFixed(3))
    }
    el.addEventListener('pointermove', onMove)
    return () => el.removeEventListener('pointermove', onMove)
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-screen items-center overflow-hidden pt-28 pb-24"
    >
      {/* Background layers */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="aurora-blob -top-32 -left-20 h-[32rem] w-[32rem] bg-accent" />
        <div className="aurora-blob top-1/4 -right-24 h-[30rem] w-[30rem] bg-lavender" style={{ animationDelay: '-8s' }} />
        <div className="aurora-blob -bottom-40 left-1/3 h-[26rem] w-[26rem] bg-[#3b5bdb]" style={{ animationDelay: '-15s' }} />
        <div className="hero-grid absolute inset-0" />
        <div className="spotlight absolute inset-0" />
        <div className="grain absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-abyss" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="fade-in mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pr-5 pl-1.5 text-sm text-mist backdrop-blur">
            <span className="relative shrink-0">
              <span className="block rounded-full bg-gradient-to-br from-accent to-lavender p-[1.5px]">
                <img
                  src={profile.avatar}
                  alt=""
                  width="36"
                  height="36"
                  className="h-9 w-9 rounded-full border border-abyss object-cover"
                />
              </span>
              {/* "Available" status dot */}
              <span className="absolute -right-0.5 -bottom-0.5 flex h-3 w-3" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-abyss bg-accent" />
              </span>
            </span>
            <span>
              <span className="text-ink">{profile.name}</span> · Taking on new projects
            </span>
          </p>

          <h1 id="hero-heading" className="font-serif text-5xl leading-[1.05] sm:text-7xl">
            <span className="sr-only">Beautiful websites for local businesses, built with care.</span>
            <span aria-hidden="true">
              {headline.map((w, i) => (
                <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <span
                    className={`word-rise ${w.accent ? 'text-gradient italic' : ''}`}
                    style={{ animationDelay: `${150 + i * 90}ms` }}
                  >
                    {w.text}
                  </span>
                </span>
              ))}
            </span>
          </h1>

          <p className="fade-in mt-8 text-xl text-mist sm:text-2xl" style={{ animationDelay: '900ms' }}>
            <span className="sr-only">Designing and building for {audiences.join(', ')}.</span>
            <span aria-hidden="true">
              Designing &amp; building for{' '}
              <span className="inline-block overflow-hidden align-bottom">
                <span key={index} className="word-swap font-serif text-2xl text-ink italic sm:text-3xl">
                  {audiences[index]}
                </span>
              </span>
            </span>
          </p>

          <p className="fade-in mt-8 max-w-xl leading-relaxed text-mist" style={{ animationDelay: '1050ms' }}>
            I design and build beautiful, mobile-friendly websites for cafés, shops, studios and local services around
            Barcelona. With a keen eye for detail and a background in diving and teaching, I keep things calm, clear
            and simple, from the first chat to launch day.
          </p>

          <div className="fade-in mt-12 flex flex-wrap items-center gap-8" style={{ animationDelay: '1200ms' }}>
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-abyss"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-accent to-lavender transition-transform duration-500 ease-out group-hover:translate-x-0" />
              <span className="relative">View My Work</span>
              <ArrowRightIcon width={16} height={16} className="relative transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="link-underline pb-1 text-sm text-ink">
              Get in Touch
            </a>
          </div>

          <ul
            aria-label="Highlights"
            className="fade-in mt-14 flex max-w-xl flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-mist"
            style={{ animationDelay: '1350ms' }}
          >
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <span aria-hidden="true" className="text-xs text-lavender">✦</span>
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="fade-in lg:col-span-5" style={{ animationDelay: '600ms' }}>
          <FloatingCards />
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-xs tracking-[0.3em] text-mist uppercase sm:flex"
      >
        Scroll
        <span className="scroll-cue relative h-12 w-px overflow-hidden bg-line" />
      </a>
    </section>
  )
}
