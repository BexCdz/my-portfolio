/* eslint-disable react-refresh/only-export-components */
// Privacy policy page (English / Spanish), at /privacy.html
import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { initAnalytics } from './analytics'
import { LanguageProvider, useData, useLang } from './i18n.jsx'

const UPDATED = { en: '30 November 2026', es: '30 de noviembre de 2026' }

// Each section: [heading, ...paragraphs]. "{email}" and "{name}" are filled in from data.js.
const content = {
  en: {
    title: 'Privacy policy',
    intro:
      'This page explains what personal data this website collects, why, and what your rights are. I keep it simple: I only collect what I need to reply to you.',
    updated: 'Last updated',
    back: 'Back to the website',
    sections: [
      ['Who is responsible for your data', 'The person responsible for this website and your data is {name}, a web designer based near Barcelona, Spain. You can contact me about anything on this page at {email}.'],
      [
        'What I collect and why',
        'WhatsApp and email: if you message me directly, I receive the details you choose to share, such as your name, number or email address, and use them only to reply to your enquiry and, if you wish, to prepare a proposal.',
        'Website statistics: only if you accept cookies, Google Analytics collects anonymous information about how the site is used (for example, pages visited and the type of device). IP addresses are anonymised. This helps me improve the site.',
      ],
      [
        'Legal basis',
        'Replying to your enquiry is based on your request and the steps needed before a possible agreement (GDPR article 6.1.b). Analytics cookies are based on your consent (GDPR article 6.1.a), which you can withdraw at any time.',
      ],
      [
        'Who else processes your data',
        'Netlify, Inc. hosts this website. Google LLC provides Google Analytics (only with your consent) and the web fonts used on this site. These providers may process data outside the European Union, under safeguards such as the EU–US Data Privacy Framework and standard contractual clauses. I never sell your data or share it for advertising.',
      ],
      [
        'How long I keep it',
        'I keep enquiry messages for as long as needed to deal with them, and no longer than 12 months unless we start working together, in which case I keep what is needed for that work and for legal obligations. Analytics data is kept for up to 14 months.',
      ],
      [
        'Cookies and local storage',
        'Without your consent, this site only stores two small preferences in your browser: your chosen language and your cookie choice. If you accept analytics, Google Analytics sets cookies (named _ga and _ga_…) that last up to two years. You can change your choice at any time with “Cookie settings” at the bottom of the website, or delete cookies in your browser.',
      ],
      [
        'Your rights',
        'You can ask to access, correct or delete your data, to restrict or object to its use, and to receive a copy of it. Just email me at {email}. If you think your data has not been handled properly, you can complain to the Spanish data protection authority, the Agencia Española de Protección de Datos (aepd.es).',
      ],
      ['Changes', 'If this policy changes, I will update this page and the date below.'],
    ],
  },
  es: {
    title: 'Política de privacidad',
    intro:
      'Esta página explica qué datos personales recoge esta web, para qué y cuáles son tus derechos. Lo mantengo sencillo: solo recojo lo necesario para responderte.',
    updated: 'Última actualización',
    back: 'Volver a la web',
    sections: [
      ['Responsable del tratamiento', 'La responsable de esta web y de tus datos es {name}, diseñadora web con base cerca de Barcelona (España). Puedes contactarme sobre cualquier tema de esta página en {email}.'],
      [
        'Qué datos recojo y para qué',
        'WhatsApp y correo: si me escribes directamente, recibo los datos que decidas compartir, como tu nombre, número o correo, y los uso solo para responder a tu consulta y, si lo deseas, preparar una propuesta.',
        'Estadísticas de la web: solo si aceptas las cookies, Google Analytics recoge información anónima sobre el uso de la web (por ejemplo, páginas visitadas y tipo de dispositivo). Las direcciones IP se anonimizan. Esto me ayuda a mejorar la web.',
      ],
      [
        'Base legal',
        'Responder a tu consulta se basa en tu solicitud y en las medidas previas a un posible acuerdo (artículo 6.1.b del RGPD). Las cookies de analítica se basan en tu consentimiento (artículo 6.1.a del RGPD), que puedes retirar en cualquier momento.',
      ],
      [
        'Quién más trata tus datos',
        'Netlify, Inc. aloja esta web. Google LLC proporciona Google Analytics (solo con tu consentimiento) y las fuentes tipográficas de la web. Estos proveedores pueden tratar datos fuera de la Unión Europea, con garantías como el Marco de Privacidad de Datos UE-EE. UU. y las cláusulas contractuales tipo. Nunca vendo tus datos ni los comparto con fines publicitarios.',
      ],
      [
        'Cuánto tiempo los conservo',
        'Conservo los mensajes de consulta el tiempo necesario para atenderlos y nunca más de 12 meses, salvo que empecemos a trabajar juntos; en ese caso, guardo lo necesario para el trabajo y las obligaciones legales. Los datos de analítica se conservan hasta 14 meses.',
      ],
      [
        'Cookies y almacenamiento local',
        'Sin tu consentimiento, esta web solo guarda dos pequeñas preferencias en tu navegador: el idioma elegido y tu decisión sobre las cookies. Si aceptas la analítica, Google Analytics instala cookies (llamadas _ga y _ga_…) que duran hasta dos años. Puedes cambiar tu decisión en cualquier momento con «Configurar cookies» al final de la web, o borrar las cookies en tu navegador.',
      ],
      [
        'Tus derechos',
        'Puedes solicitar el acceso, la rectificación o la supresión de tus datos, limitar u oponerte a su tratamiento y recibir una copia de ellos. Solo tienes que escribirme a {email}. Si crees que tus datos no se han tratado correctamente, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (aepd.es).',
      ],
      ['Cambios', 'Si esta política cambia, actualizaré esta página y la fecha que aparece abajo.'],
    ],
  },
}

function Privacy() {
  const { lang } = useLang()
  const { profile } = useData()
  const c = content[lang]

  useEffect(() => {
    document.title = `${c.title} | ${profile.shortName}`
  }, [c.title, profile.shortName])

  const fill = (text) => {
    const parts = text.split(/(\{email\}|\{name\})/)
    return parts.map((p, i) =>
      p === '{email}' ? (
        <a key={i} href={`mailto:${profile.email}`} className="text-ink underline decoration-accent/60 underline-offset-4 hover:text-accent">
          {profile.email}
        </a>
      ) : p === '{name}' ? (
        <span key={i} className="text-ink">{profile.name}</span>
      ) : (
        p
      ),
    )
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
      <a href="/" className="link-underline pb-0.5 text-sm text-mist hover:text-ink">← {c.back}</a>
      <h1 className="mt-10 font-serif text-5xl sm:text-6xl">{c.title}</h1>
      <p className="mt-6 text-lg leading-relaxed text-mist">{c.intro}</p>

      <div className="mt-14 space-y-12">
        {c.sections.map(([heading, ...paras]) => (
          <section key={heading} className="border-t border-line pt-8">
            <h2 className="font-serif text-2xl sm:text-3xl">{heading}</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-mist">
              {paras.map((p) => (
                <p key={p.slice(0, 24)}>{fill(p)}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-16 border-t border-line pt-8 text-sm text-mist">
        {c.updated}: {UPDATED[lang]}
      </p>
    </main>
  )
}

initAnalytics()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguageProvider>
      <Privacy />
    </LanguageProvider>
  </StrictMode>,
)
