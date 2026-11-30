import { services, workSteps } from '../data'
import { ArrowRightIcon } from './Icons'
import Reveal from './Reveal'
import Section from './Section'

// Simple line icons, one per service
const icons = [
  // New website: browser window
  <path key="a" d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Zm0 3h18M7 6.5h.01M10 6.5h.01" />,
  // Refresh: circular arrows
  <path key="b" d="M20 11a8 8 0 0 0-14.9-3.9M4 4v4h4m-4 5a8 8 0 0 0 14.9 3.9M20 20v-4h-4" />,
  // Bookings: chat bubble
  <path key="c" d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Zm-12-.5h.01M12 11.5h.01M15 11.5h.01" />,
  // Found locally: map pin
  <path key="d" d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
]

export default function Services() {
  return (
    <Section
      id="services"
      number="01"
      label="Services"
      title={<>Websites for local <em className="text-gradient">businesses</em></>}
      intro="Everything a café, shop, studio or local service needs to look great online and win new customers, designed and built by one person who cares about the details."
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <Reveal
            as="li"
            key={s.title}
            delay={i * 100}
            className="group rounded-2xl border border-line bg-white/[0.02] p-6 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.04]"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line text-accent transition-colors duration-300 group-hover:border-accent/40">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {icons[i % icons.length]}
              </svg>
            </span>
            <h3 className="mt-5 font-serif text-2xl">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-mist">{s.text}</p>
          </Reveal>
        ))}
      </ul>

      <div className="mt-20 grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-3">
          <h3 className="font-serif text-3xl">
            How it <em className="text-gradient">works</em>
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-mist">Simple, friendly and no jargon, from first chat to launch day.</p>
        </Reveal>

        <ol className="grid gap-8 sm:grid-cols-2 md:col-span-9 lg:grid-cols-4">
          {workSteps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 100} className="border-t border-line pt-5">
              <span className="font-serif text-2xl text-lavender italic">{String(i + 1).padStart(2, '0')}</span>
              <p className="mt-2 text-ink">{step.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>

      <Reveal className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-gradient-to-r from-accent/[0.06] to-lavender/[0.08] p-8 sm:flex-row sm:items-center">
        <div>
          <p className="font-serif text-3xl">Have a business that needs a website?</p>
          <p className="mt-2 text-mist">Tell me about it. The first chat is free and there&apos;s no obligation.</p>
        </div>
        <a
          href="#contact"
          className="group relative inline-flex shrink-0 items-center gap-3 overflow-hidden rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-abyss"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-accent to-lavender transition-transform duration-500 ease-out group-hover:translate-x-0" />
          <span className="relative">Let&apos;s talk</span>
          <ArrowRightIcon width={16} height={16} className="relative transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </Reveal>
    </Section>
  )
}
