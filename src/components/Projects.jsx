import { useEffect, useRef, useState } from 'react'
import { useData, useLang } from '../i18n'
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
  const { t } = useLang()
  return (
    <a href={href} target="_blank" rel="noreferrer" className="group/link inline-flex items-center gap-2 text-ink hover:text-accent">
      <span className="link-underline pb-0.5">{label}</span>
      <ArrowRightIcon
        width={14}
        height={14}
        className="-rotate-45 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
      />
      <span className="sr-only">{suffix} {title} {t.projects.newTab}</span>
    </a>
  )
}

function Links({ p }) {
  const { t } = useLang()
  return (
    <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
      {p.liveUrl && <ProjectLink href={p.liveUrl} label={p.liveLabel ?? t.projects.liveDemo} suffix="·" title={p.title} />}
      {p.githubUrl && <ProjectLink href={p.githubUrl} label={t.projects.github} suffix="·" title={p.title} />}
      {p.videoUrl && <ProjectLink href={p.videoUrl} label={t.projects.video} suffix="·" title={p.title} />}
    </div>
  )
}

function Stack({ items }) {
  const { t } = useLang()
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.projects.techStack}>
      {items.map((t) => (
        <li key={t} className="rounded-full border border-line bg-white/[0.02] px-3 py-1 text-xs text-mist">
          {t}
        </li>
      ))}
    </ul>
  )
}

function FeaturedProject({ p, reverse }) {
  const { t } = useLang()
  return (
    <Reveal as="article" className="group/featured grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
        {p.previewUrl || p.previewImage ? (
          <div className="group">
            <TiltFrame aspect="aspect-[16/10]">
              <PreviewWithPhone p={p} />
            </TiltFrame>
            <p className="mt-4 text-xs text-mist">{t.projects.hoverHint}</p>
          </div>
        ) : (
          <FeaturedGallery p={p} />
        )}
      </div>

      <div className="lg:col-span-5">
        <p className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-3 py-1 text-xs tracking-[0.15em] text-accent uppercase">
          <span aria-hidden="true">✦</span> {p.badge ?? t.projects.featured}
        </p>
        <h3 className="mt-5 font-serif text-5xl">{p.title}</h3>
        <p className="mt-2 text-sm text-lavender">{p.type}</p>
        <p className="mt-5 leading-relaxed text-mist">{p.description}</p>
        {p.role && (
          <p className="mt-4 border-l-2 border-lavender/60 pl-4 text-sm leading-relaxed text-ink/90">
            <span className="text-lavender">{t.projects.myRole} · </span>
            {p.role}
          </p>
        )}

        {p.highlightsLabel && <p className="mt-6 text-xs tracking-[0.2em] text-lavender uppercase">{p.highlightsLabel}</p>}
        <ul className={`${p.highlightsLabel ? 'mt-3' : 'mt-6'} space-y-3`}>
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
    </Reveal>
  )
}

// Main screenshot + thumbnail strip + full-size viewer
function FeaturedGallery({ p }) {
  const { t } = useLang()
  const [active, setActive] = useState(0)
  const [viewer, setViewer] = useState(null)
  const main = p.gallery[active]
  const cols = p.gallery.length > 6 ? 'grid-cols-7' : 'grid-cols-6'

  return (
    <>
        <div className="group">
          <button
            type="button"
            onClick={() => setViewer(active)}
            className="block w-full cursor-zoom-in text-left"
            aria-label={`${t.projects.enlarge}: ${main.alt}`}
          >
            <TiltFrame aspect="aspect-[16/9]">
              {/* Every screenshot is shown in full (never cropped) on a soft gradient stage */}
              <div
                className="h-full w-full p-3 sm:p-5"
                style={{
                  backgroundImage:
                    'radial-gradient(at 20% 15%, rgb(232 180 138 / 0.18), transparent 55%), radial-gradient(at 85% 90%, rgb(217 130 107 / 0.2), transparent 55%)',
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

        <ul className={`mt-4 grid ${cols} gap-2 sm:gap-3`} aria-label={`${p.title} · ${t.projects.screenshots}`}>
          {p.gallery.map((g, i) => (
            <li key={g.src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`${t.projects.showShot} ${i + 1}: ${g.alt}`}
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

      <Lightbox images={p.gallery} index={viewer} onChange={setViewer} onClose={() => setViewer(null)} />
    </>
  )
}

// Portrait (mobile) screenshots shown as phones on a soft gradient stage
function PhoneScreens({ screens }) {
  return (
    <div
      className="flex h-full w-full items-center justify-center gap-4 bg-surface sm:gap-6"
      style={{
        backgroundImage:
          'radial-gradient(at 25% 30%, rgb(232 180 138 / 0.25), transparent 55%), radial-gradient(at 80% 75%, rgb(217 130 107 / 0.3), transparent 55%)',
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

// Live, scaled-down preview of a real page (rendered at desktop width).
// On hover it slowly scrolls through the design.
const PREVIEW_WIDTH = 1280
function LivePreview({ url, title }) {
  const box = useRef(null)
  const frame = useRef(null)
  const raf = useRef(0)
  const [scale, setScale] = useState(0.3)
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / PREVIEW_WIDTH))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const win = () => {
    try {
      return frame.current?.contentWindow
    } catch {
      return null
    }
  }
  const scrollTo = (dir) => {
    cancelAnimationFrame(raf.current)
    const w = win()
    if (!w || reduced) return
    const step = () => {
      const max = w.document.documentElement.scrollHeight - w.innerHeight
      const next = dir > 0 ? Math.min(max, w.scrollY + 3) : Math.max(0, w.scrollY - 24)
      w.scrollTo(0, next)
      if ((dir > 0 && next < max) || (dir < 0 && next > 0)) raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }
  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  return (
    <div
      ref={box}
      className="relative h-full w-full overflow-hidden bg-white"
      onPointerEnter={() => scrollTo(1)}
      onPointerLeave={() => scrollTo(-1)}
    >
      <iframe
        ref={frame}
        src={url}
        title={`Live preview of ${title}`}
        loading="lazy"
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 origin-top-left border-0"
        style={{ width: PREVIEW_WIDTH, height: `${100 / scale}%`, transform: `scale(${scale})` }}
      />
    </div>
  )
}

// A tall full-page screenshot that scrolls to its bottom while the card is hovered.
// The scroll distance is worked out from the image's real proportions.
function ScrollingImage({ src, alt = '', seconds = 10, className = '' }) {
  const box = useRef(null)
  const [shift, setShift] = useState(0)

  const measure = (img) => {
    const el = box.current
    if (!el || !img.naturalWidth) return
    const imgHeight = el.clientWidth * (img.naturalHeight / img.naturalWidth)
    setShift(Math.max(0, 1 - el.clientHeight / imgHeight) * 100)
  }

  return (
    <span ref={box} className={`block overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={(e) => measure(e.currentTarget)}
        style={{ '--shift': `-${shift}%`, transitionDuration: `${seconds}s` }}
        className="block w-full transition-transform ease-linear group-hover:[transform:translateY(var(--shift))] motion-reduce:transition-none"
      />
    </span>
  )
}

// Desktop preview (live page or full-page screenshot) with an optional phone showing the mobile layout.
// On hover both scroll through their designs; click opens the live page or the full-size design.
function PreviewWithPhone({ p }) {
  const { t } = useLang()
  const href = p.previewUrl ?? p.previewImage
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="relative block h-full w-full"
      aria-label={`${t.projects.openDesign} ${p.title} ${t.projects.newTab}`}
    >
      {p.previewUrl ? (
        <LivePreview url={p.previewUrl} title={p.title} />
      ) : (
        <ScrollingImage src={p.previewImage} alt={p.previewAlt ?? `${p.title} desktop design`} seconds={14} className="h-full w-full bg-white" />
      )}
      {p.previewMobile && (
        <span
          aria-hidden="true"
          className="absolute right-[4%] bottom-[6%] block aspect-[9/19] w-[22%] max-w-[150px] overflow-hidden rounded-[14px] border-[3px] border-[#1c1c19] bg-white shadow-2xl shadow-black/50 transition-transform duration-500 group-hover:-translate-y-1"
        >
          <ScrollingImage src={p.previewMobile} seconds={9} className="h-full w-full" />
        </span>
      )}
    </a>
  )
}

function ProjectCard({ p, i }) {
  const { t } = useLang()
  return (
    <article className="group">
      <TiltFrame>
        {p.previewUrl || p.previewImage ? (
          <PreviewWithPhone p={p} />
        ) : p.screens ? (
          <PhoneScreens screens={p.screens} />
        ) : (
          <ImagePlaceholder
            src={p.image}
            alt={p.imageAlt ?? `Screenshot of ${p.title}`}
            label={t.projects.screenshot}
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
  const { projects } = useData()
  const { t } = useLang()
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <Section
      id="projects"
      number="03"
      label={t.projects.label}
      title={<>{t.projects.title[0]} <em className="text-gradient">{t.projects.title[1]}</em></>}
      intro={t.projects.intro}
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
