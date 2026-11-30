import { useData, useLang } from '../i18n'
import Reveal from './Reveal'
import Section from './Section'

export default function Skills() {
  const { skillGroups } = useData()
  const { t } = useLang()
  return (
    <Section id="skills" number="05" label={t.skills.label} title={<>{t.skills.title[0]} <em className="text-gradient">{t.skills.title[1]}</em></>}>
      <div className="grid gap-6 sm:grid-cols-3 md:ml-[25%]">
        {skillGroups.map((g, i) => (
          <Reveal
            key={g.title}
            delay={i * 120}
            className="rounded-2xl border border-line bg-white/[0.02] p-6 transition-colors duration-300 hover:border-white/20"
          >
            <h3 className="border-b border-line pb-4 text-sm text-lavender">{g.title}</h3>
            <ul className="mt-4 space-y-3">
              {g.skills.map((s) => (
                <li
                  key={s}
                  className="text-ink/90 transition-[color,transform] duration-300 hover:translate-x-1 hover:text-accent"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
