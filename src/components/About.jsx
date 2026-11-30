import { useData, useLang } from '../i18n'
import ImagePlaceholder from './ImagePlaceholder'
import Reveal from './Reveal'
import Section from './Section'

export default function About() {
  const { profile, strengths } = useData()
  const { lang, t } = useLang()
  return (
    <Section
      id="about"
      number="02"
      label={t.about.label}
      title={<>{t.about.title[0]} <em className="text-gradient">{t.about.title[1]}</em></>}
    >
      <div className="grid gap-14 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <div className="group relative">
            {/* Offset gradient frame that slides in on hover */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-gradient-to-br from-accent to-lavender opacity-70 transition-transform duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-abyss">
              <ImagePlaceholder
                src={profile.photo}
                alt={`${t.about.photoAlt} ${profile.name}`}
                label="Your photo"
                variant={3}
                className="transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </div>
          <p className="mt-8 text-sm text-mist">{profile.location}</p>
        </Reveal>

        <div className="md:col-span-8 md:pl-8">
          <Reveal className="space-y-6 text-lg leading-relaxed text-mist">
            {lang === 'es' ? (
              <>
                <p>
                  Soy {profile.firstName}. Empecé mi carrera como <span className="text-ink">buceadora profesional</span>,
                  trabajando por todo el mundo y, más tarde, gestionando la seguridad y el cumplimiento normativo del buceo
                  en un acuario del Reino Unido, donde las señales claras, la planificación cuidadosa y la calma lo son
                  todo.
                </p>
                <p>
                  Dar clases en España me enseñó que, si algo no está claro, la gente se pierde, y con las webs pasa lo
                  mismo. Eso me llevó al desarrollo web. Me gradué en <span className="text-ink">SheCodes Front-End</span>{' '}
                  en octubre de 2026, colaboro como desarrolladora frontend voluntaria en UKSEDS y participé en el NASA
                  Space Apps Challenge de Barcelona. Ahora <span className="text-ink">diseño y desarrollo</span> webs
                  para negocios locales de la zona de Barcelona.
                </p>
                <p>
                  Además del código, soy responsable de Barcelona Connect en SWAN, la Space Women Alliance, y defiendo
                  con orgullo a las <span className="text-ink">mujeres en la tecnología y el espacio</span>. También
                  soy <span className="text-ink">mamá de dos peques</span>, lo que me ha enseñado a aprovechar cada hora y a
                  mantener la calma en medio del caos.
                </p>
              </>
            ) : (
            <>
            <p>
              I&apos;m {profile.firstName}. I started my career as a{' '}
              <span className="text-ink">professional diver</span>, working all over the world and later managing
              dive safety and compliance at a UK aquarium, where clear signals, careful planning and a calm head
              are everything.
            </p>
            <p>
              Teaching in Spain showed me that if something isn&apos;t clear, people get lost, and websites work
              the same way. That drew me to frontend development. I graduated from{' '}
              <span className="text-ink">SheCodes Front-End</span> in October 2026, volunteer as a frontend
              developer for UKSEDS, and competed in the NASA Space Apps Challenge in Barcelona. Now I{' '}
              <span className="text-ink">design and build</span> websites for local businesses around Barcelona.
            </p>
            <p>
              Beyond code, I&apos;m Barcelona Connect Lead for SWAN, the Space Women Alliance, and a proud advocate
              for <span className="text-ink">women in tech and space</span>. I&apos;m also a{' '}
              <span className="text-ink">mum of two</span>, which has taught me to use every hour well and stay
              calm in the chaos.
            </p>
            </>
            )}
          </Reveal>

          <dl className="mt-14 grid gap-4 sm:grid-cols-2">
            {strengths.map((s, i) => (
              <Reveal
                key={s.title}
                delay={i * 100}
                className="group rounded-2xl border border-line bg-white/[0.02] p-6 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.04]"
              >
                <dt className="flex items-center gap-3 text-ink">
                  <span className="font-serif text-xl text-lavender italic">{String(i + 1).padStart(2, '0')}</span>
                  {s.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-mist">{s.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
