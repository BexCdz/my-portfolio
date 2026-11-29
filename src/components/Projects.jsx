import { useRef, useState } from 'react'
import { projects } from '../data'
import { ArrowRightIcon } from './Icons'
import ImagePlaceholder from './ImagePlaceholder'
import Lightbox from './Lightbox'
import { hasFinePointer, useReducedMotion } from './motion'
import Reveal from './Reveal'
import Section from './Section'

// Browser-window frame that tilts gently towards the cursor
function TiltFrame({ children, aspect = 'aspect-[16/10]' }) {
  const ref = useRef(null)
  const glare = useRef(null)
  const reduced = useReducedMotion()

  const onMove = (e) => {
    if (reduced || !hasFinePointer()) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    ref.current.style.transform = `perspective(1200px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 7}deg) translateY(-4px)`
    glare.current.style.background = `radial-gradient(500px circle at ${x * 100}% ${y * 100}%, rgb(255 255 255 / 0.08), transparent 50%)`
    glare.current.style.opacity = '1'
  }
  const onLeave = () => {
    ref.current.style.transform = ''
    glare.current.style.opacity = '0'
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative overflow-hidden rounded-xl border border-line bg-surface shadow-2xl shadow-black/40 transition-[transform,border-color] duration-300 ease-out group-hover:border-white/20"
    >
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
      </div>
      <div className={`${aspect} overflow-hidden`}>{children}</div>
      <div ref={glare} aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300" />
    </div>
  )
}

function ProjectLink({ href, label, title, suffix }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="group/link inline-flex items-center gap-2 text-ink hover:text-accent">
      <span className="link-underline pb-0.5">{label}</span>
      <ArrowRightIcon
        width={14}
        height={14}
        className="-rotate-45 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
      />
      <span className="sr-only">{suffix} {title} (opens in new tab)</span>
    </a>
  )
}

function Links({ p }) {
  return (
    <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
      {p.liveUrl && <ProjectLink href={p.liveUrl} label={p.liveLabel ?? "Live Demo"} suffix="of" title={p.title} />}
      {p.githubUrl && <ProjectLink href={p.githubUrl} label="GitHub" suffix="repository for" title={p.title} />}
      {p.videoUrl && <ProjectLink href={p.videoUrl} label="Watch Video" suffix="demonstration of" title={p.title} />}
    </div>
  )
}

function Stack({ items }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-line bg-white/[0.02] px-3 py-1 text-xs text-mist">
          {t}
        </li>
      ))}
    </ul>
  )
}

function FeaturedProject({ p, reverse }) {
  const [active, setActive] = useState(0)
  const [viewer, setViewer] = useState(null)
  const main = p.gallery[active]
  const cols = p.gallery.length > 6 ? 'grid-cols-7' : 'grid-cols-6'

  return (
    <Reveal as="article" className="group/featured grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
        <div className="group">
          <button
            type="button"
            onClick={() => setViewer(active)}
            className="block w-full cursor-zoom-in text-left"
            aria-label={`Enlarge screenshot: ${main.alt}`}
          >
            <TiltFrame aspect="aspect-[16/9]">
              {/* Every screenshot is shown in full (never cropped) on a soft gradient stage */}
              <div
                className="h-full w-full p-3 sm:p-5"
                style={{
                  backgroundImage:
                    'radial-gradient(at 20% 15%, rgb(125 211 224 / 0.18), transparent 55%), radial-gradient(at 85% 90%, rgb(184 164 240 / 0.2), transparent 55%)',
                }}
              >
                <img
                  key={main.src}
                  src={main.src}
                  alt={main.alt}
                  className="fade-in h-full w-full object-contain drop-shadow-[0_12px_24px_rgb(0_0_0/0.45)] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </div>
            </TiltFrame>
          </button>
        </div>

        <ul className={`mt-4 grid ${cols} gap-2 sm:gap-3`} aria-label={`${p.title} screenshots`}>
          {p.gallery.map((g, i) => (
            <li key={g.src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show screenshot ${i + 1}: ${g.alt}`}
                aria-pressed={i === active}
                className={`block aspect-[4/3] w-full overflow-hidden rounded-lg border transition-all duration-300 ${
                  i === active ? 'border-accent opacity-100' : 'border-line opacity-55 hover:opacity-100'
                }`}
              >
                <img src={g.src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-5">
        <p className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-3 py-1 text-xs tracking-[0.15em] text-accent uppercase">
          <span aria-hidden="true">✦</span> Featured project
        </p>
        <h3 className="mt-5 font-serif text-5xl">{p.title}</h3>
        <p className="mt-2 text-sm text-lavender">{p.type}</p>
        <p className="mt-5 leading-relaxed text-mist">{p.description}</p>
        {p.role && (
          <p className="mt-4 border-l-2 border-lavender/60 pl-4 text-sm leading-relaxed text-ink/90">
            <span className="text-lavender">My role · </span>
            {p.role}
          </p>
        )}

        <ul className="mt-6 space-y-3">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm leading-relaxed text-ink/90">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-accent to-lavender" />
              {h}
            </li>
          ))}
        </ul>

        <Stack items={p.stack} />
        <Links p={p} />
      </div>

      <Lightbox images={p.gallery} index={viewer} onChange={setViewer} onClose={() => setViewer(null)} />
    </Reveal>
  )
}

// Portrait (mobile) screenshots shown as phones on a soft gradient stage
function PhoneScreens({ screens }) {
  return (
    <div
      className="flex h-full w-full items-center justify-center gap-4 bg-surface sm:gap-6"
      style={{
        backgroundImage:
          'radial-gradient(at 25% 30%, rgb(125 211 224 / 0.25), transparent 55%), radial-gradient(at 80% 75%, rgb(184 164 240 / 0.3), transparent 55%)',
      }}
    >
      {screens.map((s, i) => (
        <div
          key={s.src}
          className={`h-[82%] overflow-hidden rounded-[14px] border-[3px] border-[#1a2335] shadow-xl shadow-black/50 transition-transform duration-500 ease-out ${
            i % 2 ? 'translate-y-3 group-hover:-translate-y-1' : '-translate-y-3 group-hover:translate-y-1'
          }`}
        >
          <img src={s.src} alt={s.alt} loading="lazy" className="h-full w-auto object-cover" />
        </div>
      ))}
    </div>
  )
}

function ProjectCard({ p, i }) {
  return (
    <article className="group">
      <TiltFrame>
        {p.screens ? (
          <PhoneScreens screens={p.screens} />
        ) : (
          <ImagePlaceholder
            src={p.image}
            alt={p.imageAlt ?? `Screenshot of ${p.title}`}
            label="Screenshot"
            variant={i}
            className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        )}
      </TiltFrame>

      <h3 className="mt-7 font-serif text-3xl transition-colors duration-300 group-hover:text-accent">{p.title}</h3>
      <p className="mt-1 text-sm text-lavender">{p.type}</p>
      <p className="mt-4 leading-relaxed text-mist">{p.description}</p>
      <Stack items={p.stack} />
      <Links p={p} />
    </article>
  )
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <Section
      id="projects"
      number="02"
      label="Projects"
      title={<>Selected <em className="text-gradient">work</em></>}
      intro="Websites and interfaces designed and built with attention to every detail."
    >
      <div className="space-y-28">
        {featured.map((p, i) => (
          <FeaturedProject key={p.title} p={p} reverse={i % 2 === 1} />
        ))}

        {others.length > 0 && (
          <ul className="grid gap-x-10 gap-y-20 md:grid-cols-2">
            {others.map((p, i) => (
              <Reveal as="li" key={`${p.title}-${i}`} delay={(i % 2) * 120}>
                <ProjectCard p={p} i={i} />
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </Section>
  )
}
