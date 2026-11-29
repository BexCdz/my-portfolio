import Reveal from './Reveal'

export default function Section({ id, number, label, title, intro, children }) {
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId} className="relative py-24 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal as="header" className="mb-16 grid gap-6 md:grid-cols-12">
          <p className="flex items-center gap-3 text-sm text-mist md:col-span-3">
            <span className="font-serif text-lg text-accent italic">{number}</span>
            <span aria-hidden="true" className="h-px w-8 bg-line" />
            {label}
          </p>
          <div className="md:col-span-9">
            <h2 id={headingId} className="font-serif text-5xl leading-[1.05] sm:text-6xl">
              {title}
            </h2>
            {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">{intro}</p>}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
