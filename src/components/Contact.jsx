import { track } from '../analytics'
import { useData, useLang, useWhatsAppLink } from '../i18n'
import { ArrowRightIcon } from './Icons'
import Reveal from './Reveal'
import Section from './Section'

export default function Contact() {
  const { profile } = useData()
  const { t } = useLang()
  const whatsapp = useWhatsAppLink()
  const links = [
    ...(whatsapp ? [{ label: 'WhatsApp', href: whatsapp, text: t.contact.whatsappText, note: t.contact.whatsappNote, external: true, event: 'contact_whatsapp' }] : []),
    { label: t.contact.email, href: `mailto:${profile.email}`, text: profile.email, external: false, event: 'contact_email' },
    { label: 'LinkedIn', href: profile.linkedin, text: profile.name, external: true },
    { label: 'GitHub', href: profile.github, text: profile.github.replace('https://', ''), external: true },
  ]

  return (
    <Section
      id="contact"
      number="06"
      label={t.contact.label}
      title={<>{t.contact.title[0]} <em className="text-gradient">{t.contact.title[1]}</em></>}
      intro={t.contact.intro}
    >
      <Reveal className="grid items-center gap-14 md:grid-cols-12">
        <div className="flex items-center gap-5 md:col-span-4">
          <div className="shrink-0 rounded-full bg-gradient-to-br from-accent to-lavender p-[2px]">
            <img
              src={profile.contactPhoto}
              alt={`${profile.name}, ${t.contact.photoAlt}`}
              className="h-28 w-28 rounded-full border-2 border-abyss object-cover object-top"
            />
          </div>
          <div>
            <p className="font-serif text-3xl">{profile.firstName}</p>
            <p className="text-sm text-mist">{profile.role}</p>
            <p className="mt-1 text-sm text-mist">{profile.location}</p>
          </div>
        </div>

        <ul className="md:col-span-8" aria-label={t.contact.reach}>
          {links.map((l) => (
            <li key={l.label} className="border-t border-line last:border-b">
              <a
                href={l.href}
                target={l.external ? '_blank' : undefined}
                rel={l.external ? 'noreferrer' : undefined}
                onClick={l.event ? () => track(l.event, { location: 'contact' }) : undefined}
                className="group flex items-center justify-between gap-6 py-6"
              >
                <span className="min-w-0">
                  <span className="block text-sm text-mist">{l.label}</span>
                  <span className="mt-1 block truncate font-serif text-2xl text-ink transition-colors duration-300 group-hover:text-accent sm:text-3xl">
                    {l.text}
                  </span>
                  {l.note && <span className="mt-1 block text-sm text-mist">{l.note}</span>}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-mist transition-all duration-300 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-accent group-hover:to-lavender group-hover:text-abyss"
                >
                  <ArrowRightIcon
                    width={16}
                    height={16}
                    className={`transition-transform duration-300 ${l.external ? '-rotate-45' : ''} group-hover:translate-x-0.5`}
                  />
                </span>
                {l.external && <span className="sr-only"> {t.projects.newTab}</span>}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
