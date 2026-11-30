import { useEffect, useRef, useState } from 'react'
import { useData, useLang } from '../i18n'
import Lightbox from './Lightbox'
import Reveal from './Reveal'
import Section from './Section'

export default function Experience() {
  const { certificates, journey } = useData()
  const { t } = useLang()
  const certImages = certificates.map((c) => ({ src: c.image, alt: `${c.title} · ${c.issuer} · ${c.date}` }))
  const listRef = useRef(null)
  const fillRef = useRef(null)
  const [openCert, setOpenCert] = useState(null)

  // Timeline line fills as the list scrolls through the viewport
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = listRef.current
      if (!el || !fillRef.current) return
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - r.top) / r.height))
      fillRef.current.style.transform = `scaleY(${p})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <Section
      id="experience"
      number="04"
      label={t.experience.label}
      title={<>{t.experience.title[0]} <em className="text-gradient">{t.experience.title[1]}</em></>}
      intro={t.experience.intro}
    >
      <div className="md:ml-[25%]">
        <ol ref={listRef} className="relative pl-10">
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-px bg-line" />
          <span
            ref={fillRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-gradient-to-b from-accent to-lavender"
            style={{ transform: 'scaleY(0)' }}
          />
          {journey.map((j, i) => (
            <Reveal as="li" key={j.title} delay={i * 80} className="relative pb-14 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute top-2 -left-10 h-[11px] w-[11px] rounded-full border-2 border-abyss bg-gradient-to-br from-accent to-lavender ring-4 ring-abyss"
              />
              <p className="text-xs tracking-[0.2em] text-mist uppercase">{j.period}</p>
              <h3 className="mt-2 font-serif text-3xl">{j.title}</h3>
              <p className="mt-1 text-sm text-accent">{j.place}</p>
              <p className="mt-4 max-w-xl leading-relaxed text-mist">{j.text}</p>
              {j.image && (
                <figure className={`group mt-6 ${j.imageWidth ?? "max-w-md"} overflow-hidden rounded-2xl border border-line`}>
                  <img
                    src={j.image}
                    alt={j.imageAlt}
                    loading="lazy"
                    className={`${j.imageAspect ?? "aspect-[4/3]"} w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]`}
                  />
                </figure>
              )}
            </Reveal>
          ))}
        </ol>

        <div className="mt-24">
          <Reveal as="h3" className="mb-8 flex items-center gap-3 text-sm text-mist">
            <span aria-hidden="true" className="h-px w-8 bg-line" />
            {t.experience.certificates}
          </Reveal>
          <ul className="grid gap-6 sm:grid-cols-2">
            {certificates.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 120}>
                <button
                  type="button"
                  onClick={() => setOpenCert(i)}
                  className="group block w-full overflow-hidden rounded-2xl border border-line bg-white/[0.02] text-left transition-colors duration-300 hover:border-white/20"
                >
                  <div className="aspect-[4/3] overflow-hidden border-b border-line bg-abyss">
                    <img
                      src={c.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs tracking-[0.2em] text-mist uppercase">{c.date}</p>
                    <p className="mt-2 font-serif text-2xl transition-colors group-hover:text-accent">{c.title}</p>
                    <p className="mt-1 text-sm text-lavender">{c.issuer}</p>
                    <p className="mt-3 text-xs text-mist">{c.detail}</p>
                    <span className="mt-4 inline-block text-sm text-ink">
                      <span className="link-underline pb-0.5">{t.experience.viewCert}</span>
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      <Lightbox images={certImages} index={openCert} onChange={setOpenCert} onClose={() => setOpenCert(null)} />
    </Section>
  )
}
