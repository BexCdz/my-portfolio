import { useLang } from '../i18n'

// Decorative scrolling band. The same ideas are covered properly in the Services section.
export default function Marquee() {
  const { t } = useLang()
  const row = [...t.marquee, ...t.marquee]
  return (
    <div aria-hidden="true" className="marquee overflow-hidden border-y border-line py-7">
      <div className="marquee-track flex w-max items-center gap-10">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className={`font-serif text-3xl sm:text-4xl ${i % 2 ? 'text-mist/60' : 'italic text-ink'}`}>
              {item}
            </span>
            <span className="text-lg text-lavender">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
