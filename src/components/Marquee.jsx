const items = [
  'Websites',
  'Cafés & restaurants',
  'Shops & studios',
  'Online bookings',
  'Mobile-friendly',
  'Found on Google',
  'Website refreshes',
  'Attention to detail',
]

// Decorative scrolling band. The same skills are listed properly in the Skills section.
export default function Marquee() {
  const row = [...items, ...items]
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
