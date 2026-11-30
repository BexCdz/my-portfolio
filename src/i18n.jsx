/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import * as en from './data'
import * as es from './data.es'

// Interface wording. Content (projects, timeline, services...) lives in data.js / data.es.js.
const ui = {
  en: {
    skip: 'Skip to content',
    privacy: 'Privacy policy',
    backToTop: 'Back to top',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    language: 'Language',
    hero: {
      greeting: 'Hi, I’m Rebecca',
      badge: 'Taking on new projects',
      headline: [
        { text: 'Beautiful' },
        { text: 'websites' },
        { text: 'for' },
        { text: 'local' },
        { text: 'businesses,' },
        { text: 'built' },
        { text: 'with' },
        { text: 'care.', accent: true },
      ],
      designingFor: 'Designing & building for',
      audiences: ['cafés & restaurants', 'shops & boutiques', 'studios & salons', 'local services', 'anyone with an idea'],
      bio: 'I design and build beautiful, mobile-friendly websites for cafés, shops, studios and local services around Barcelona. With a keen eye for detail and a background in diving and teaching, I keep things calm, clear and simple, from the first chat to launch day.',
      viewWork: 'View My Work',
      getInTouch: 'Get in Touch',
      highlightsLabel: 'Highlights',
      highlights: ['Websites for local businesses', 'Mobile-friendly & fast', 'Based near Barcelona', 'SheCodes Front-End graduate'],
      scroll: 'Scroll',
      scrollAria: 'Scroll to Services',
      cards: {
        palette: 'Brand palette',
        paletteNames: 'Terracotta · Sage · Sand',
        type: 'Type',
        typeNote: 'Headlines with character',
        chatTitle: 'Example · café booking',
        chatIn: 'Hi! Do you have a table for 4 on Saturday?',
        chatOut: 'Yes! See you at 11:00 ☀️',
        menu: 'Menu',
        findUs: 'Find us',
        mobile: 'Mobile ✓',
        book: 'Book via WhatsApp',
      },
    },
    marquee: ['Websites', 'Cafés & restaurants', 'Shops & studios', 'Online bookings', 'Mobile-friendly', 'Found on Google', 'Website refreshes', 'Attention to detail'],
    services: {
      label: 'Services',
      title: ['Websites for local', 'businesses'],
      intro: 'Everything a café, shop, studio or local service needs to look great online and win new customers, designed and built by one person who cares about the details.',
      how: ['How it', 'works'],
      howSub: 'Simple, friendly and no jargon, from first chat to launch day.',
      ctaTitle: 'Have a business that needs a website?',
      ctaText: 'Tell me about it. The first chat is free and there’s no obligation.',
      ctaButton: 'Let’s talk',
      ctaWhatsApp: 'Message me on WhatsApp',
    },
    about: { label: 'About', title: ['A career that started', 'underwater'], photoAlt: 'Portrait of' },
    projects: {
      label: 'Projects',
      title: ['Selected', 'work'],
      intro: 'Websites and interfaces designed and built with attention to every detail.',
      featured: 'Featured project',
      myRole: 'My role',
      hoverHint: 'Hover to scroll through the desktop and mobile designs · click to open the full design',
      liveDemo: 'Live Demo',
      github: 'GitHub',
      video: 'Watch Video',
      newTab: '(opens in new tab)',
      screenshot: 'Screenshot',
      enlarge: 'Enlarge screenshot',
      showShot: 'Show screenshot',
      screenshots: 'screenshots',
      openDesign: 'Open the design for',
      techStack: 'Tech stack',
    },
    experience: {
      label: 'Experience',
      title: ['The route that led me', 'here'],
      intro: 'Every role before code taught me something I use when building websites today.',
      certificates: 'Certificates',
      viewCert: 'View certificate',
      certificate: 'certificate',
    },
    skills: { label: 'Skills', title: ['What I work', 'with'] },
    contact: {
      label: 'Contact',
      title: ['Let’s work', 'together'],
      intro: 'Tell me about your business and what you have in mind. Whether it’s a brand-new website or a refresh, I’d love to hear from you.',
      reach: 'Ways to reach me',
      whatsappText: 'Send me a message',
      whatsappNote: 'Messages only, please. I’ll reply as soon as I can.',
      email: 'Email',
      photoAlt: 'smiling',
    },
    lightbox: { viewer: 'Image viewer', prev: 'Previous image', next: 'Next image', close: 'Close image viewer' },
    form: {
      title: 'Send me a message',
      name: 'Your name',
      email: 'Your email',
      business: 'Business name (optional)',
      need: 'What do you need?',
      needs: ['A new website', 'A website refresh', 'Bookings & enquiries', 'Help getting found on Google', 'Not sure yet'],
      message: 'Tell me about your business and your idea',
      messagePlaceholder: 'e.g. I run a small café and would love a simple site with our menu and WhatsApp bookings…',
      privacy: 'I’ll only use your details to reply to your message.',
      send: 'Send message',
      sending: 'Sending…',
      sent: 'Thank you! Your message is on its way. I’ll reply by email as soon as I can.',
      fallback: 'Opening your email app…',
    },
    cookies: {
      title: 'Cookies',
      text: 'I’d like to use Google Analytics cookies to see how visitors use this site, so I can improve it. They’re only set if you agree.',
      accept: 'Accept',
      reject: 'No thanks',
      settings: 'Cookie settings',
    },
    whatsapp: {
      greeting: 'Hi Rebecca! I’d like to talk about a website for my business.',
      float: 'Chat on WhatsApp',
    },
  },

  es: {
    skip: 'Saltar al contenido',
    privacy: 'Política de privacidad',
    backToTop: 'Volver arriba',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    language: 'Idioma',
    hero: {
      greeting: 'Hola, soy Rebecca',
      badge: 'Aceptando nuevos proyectos',
      headline: [
        { text: 'Webs' },
        { text: 'bonitas' },
        { text: 'para' },
        { text: 'negocios' },
        { text: 'locales,' },
        { text: 'hechas' },
        { text: 'con' },
        { text: 'cariño.', accent: true },
      ],
      designingFor: 'Diseño y desarrollo webs para',
      audiences: ['cafeterías y restaurantes', 'tiendas y boutiques', 'estudios y salones', 'servicios locales', 'cualquier idea'],
      bio: 'Diseño y desarrollo webs bonitas y adaptadas al móvil para cafeterías, tiendas, estudios y servicios locales de la zona de Barcelona. Con ojo para el detalle y una trayectoria en el buceo y la docencia, lo mantengo todo tranquilo, claro y sencillo, desde la primera charla hasta el día del lanzamiento.',
      viewWork: 'Ver mi trabajo',
      getInTouch: 'Hablemos',
      highlightsLabel: 'Destacados',
      highlights: ['Webs para negocios locales', 'Rápidas y adaptadas al móvil', 'Cerca de Barcelona', 'Graduada en SheCodes Front-End'],
      scroll: 'Desliza',
      scrollAria: 'Ir a Servicios',
      cards: {
        palette: 'Paleta de marca',
        paletteNames: 'Terracota · Salvia · Arena',
        type: 'Tipografía',
        typeNote: 'Titulares con carácter',
        chatTitle: 'Ejemplo · reservas de cafetería',
        chatIn: '¡Hola! ¿Tenéis mesa para 4 el sábado?',
        chatOut: '¡Sí! Os esperamos a las 11:00 ☀️',
        menu: 'Carta',
        findUs: 'Cómo llegar',
        mobile: 'Móvil ✓',
        book: 'Reservar por WhatsApp',
      },
    },
    marquee: ['Webs', 'Cafeterías y restaurantes', 'Tiendas y estudios', 'Reservas online', 'Adaptadas al móvil', 'Visibles en Google', 'Renovación de webs', 'Atención al detalle'],
    services: {
      label: 'Servicios',
      title: ['Webs para negocios', 'locales'],
      intro: 'Todo lo que una cafetería, tienda, estudio o servicio local necesita para lucir bien en internet y ganar nuevos clientes, diseñado y desarrollado por una persona que cuida cada detalle.',
      how: ['Cómo', 'funciona'],
      howSub: 'Sencillo, cercano y sin tecnicismos, desde la primera charla hasta el lanzamiento.',
      ctaTitle: '¿Tienes un negocio que necesita una web?',
      ctaText: 'Cuéntamelo. La primera charla es gratis y sin compromiso.',
      ctaButton: 'Hablemos',
      ctaWhatsApp: 'Escríbeme por WhatsApp',
    },
    about: { label: 'Sobre mí', title: ['Una carrera que empezó', 'bajo el agua'], photoAlt: 'Retrato de' },
    projects: {
      label: 'Proyectos',
      title: ['Trabajos', 'seleccionados'],
      intro: 'Webs e interfaces diseñadas y desarrolladas cuidando cada detalle.',
      featured: 'Proyecto destacado',
      myRole: 'Mi papel',
      hoverHint: 'Pasa el ratón para recorrer los diseños de ordenador y móvil · haz clic para abrir el diseño completo',
      liveDemo: 'Demo en vivo',
      github: 'GitHub',
      video: 'Ver vídeo',
      newTab: '(se abre en una pestaña nueva)',
      screenshot: 'Captura',
      enlarge: 'Ampliar captura',
      showShot: 'Mostrar captura',
      screenshots: 'capturas',
      openDesign: 'Abrir el diseño de',
      techStack: 'Tecnologías',
    },
    experience: {
      label: 'Experiencia',
      title: ['El camino que me trajo', 'hasta aquí'],
      intro: 'Cada trabajo antes del código me enseñó algo que uso hoy al crear webs.',
      certificates: 'Certificados',
      viewCert: 'Ver certificado',
      certificate: 'certificado',
    },
    skills: { label: 'Habilidades', title: ['Con qué', 'trabajo'] },
    contact: {
      label: 'Contacto',
      title: ['Trabajemos', 'juntos'],
      intro: 'Cuéntame sobre tu negocio y lo que tienes en mente. Ya sea una web nueva o una renovación, me encantará saber de ti.',
      reach: 'Formas de contactarme',
      whatsappText: 'Envíame un mensaje',
      whatsappNote: 'Solo mensajes, por favor. Te responderé lo antes posible.',
      email: 'Correo',
      photoAlt: 'sonriendo',
    },
    lightbox: { viewer: 'Visor de imágenes', prev: 'Imagen anterior', next: 'Imagen siguiente', close: 'Cerrar visor' },
    form: {
      title: 'Envíame un mensaje',
      name: 'Tu nombre',
      email: 'Tu correo',
      business: 'Nombre del negocio (opcional)',
      need: '¿Qué necesitas?',
      needs: ['Una web nueva', 'Renovar mi web', 'Reservas y consultas', 'Que me encuentren en Google', 'Aún no lo sé'],
      message: 'Cuéntame sobre tu negocio y tu idea',
      messagePlaceholder: 'p. ej. Tengo una pequeña cafetería y me gustaría una web sencilla con la carta y reservas por WhatsApp…',
      privacy: 'Solo usaré tus datos para responder a tu mensaje.',
      send: 'Enviar mensaje',
      sending: 'Enviando…',
      sent: '¡Gracias! Tu mensaje está en camino. Te responderé por correo lo antes posible.',
      fallback: 'Abriendo tu aplicación de correo…',
    },
    cookies: {
      title: 'Cookies',
      text: 'Me gustaría usar cookies de Google Analytics para saber cómo se usa esta web y poder mejorarla. Solo se activan si aceptas.',
      accept: 'Aceptar',
      reject: 'No, gracias',
      settings: 'Configurar cookies',
    },
    whatsapp: {
      greeting: '¡Hola Rebecca! Me gustaría hablar sobre una web para mi negocio.',
      float: 'Escríbeme por WhatsApp',
    },
  },
}

const LANGS = ['en', 'es']
const titles = {
  en: 'Rebecca Sarah Pearce | Websites for Local Businesses',
  es: 'Rebecca Sarah Pearce | Webs para negocios locales',
}

function initialLang() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (LANGS.includes(fromUrl)) return fromUrl
  const saved = localStorage.getItem('lang')
  if (LANGS.includes(saved)) return saved
  return /^(es|ca)\b/i.test(navigator.language) ? 'es' : 'en'
}

// Merge Spanish text over the English items (links, images and settings stay from data.js)
const mergeList = (base, tr) => base.map((item, i) => ({ ...item, ...(tr?.[i] ?? {}) }))

function buildData(lang) {
  if (lang === 'en') return en
  return {
    ...en,
    profile: { ...en.profile, ...es.profile },
    certificates: mergeList(en.certificates, es.certificates),
    services: mergeList(en.services, es.services),
    workSteps: mergeList(en.workSteps, es.workSteps),
    navLinks: mergeList(en.navLinks, es.navLinks),
    projects: mergeList(en.projects, es.projects),
    journey: mergeList(en.journey, es.journey),
    strengths: mergeList(en.strengths, es.strengths),
    skillGroups: mergeList(en.skillGroups, es.skillGroups),
  }
}

const LangContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
    document.title = titles[lang]
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, t: ui[lang], data: buildData(lang) }), [lang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

/** { lang, setLang, t } — t holds the interface wording for the current language */
export function useLang() {
  return useContext(LangContext)
}

/** Site content (data.js) in the current language */
export function useData() {
  return useContext(LangContext).data
}

/** WhatsApp chat link with a friendly greeting in the visitor's language, or null if no number is set */
export function useWhatsAppLink() {
  const { t, data } = useContext(LangContext)
  const digits = (data.profile.whatsapp ?? '').replace(/\D/g, '')
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(t.whatsapp.greeting)}` : null
}
