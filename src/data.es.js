// Spanish translations of the text in data.js.
// Each list lines up item-by-item with the English one; only the text fields are here
// (links, images and other settings come from data.js).

export const profile = {
  role: 'Diseñadora y desarrolladora web',
  location: 'Cerca de Barcelona · También en remoto',
}

export const certificates = [
  {
    title: 'Desarrolladora Front-End Junior',
    date: 'Octubre 2026',
    detail: 'Diploma verificado · HTML, CSS, JavaScript, React',
  },
  {
    title: 'Galactic Problem Solver',
    date: 'Noviembre 2026',
    detail: 'Certificado de participación · Barcelona',
  },
]

export const services = [
  {
    title: 'Una web nueva',
    text: 'Una web bonita y a medida, diseñada para tu negocio y tus clientes. Perfecta en el móvil desde el primer día.',
  },
  {
    title: 'Renovar tu web',
    text: 'Dale a una web anticuada un aire moderno: más rápida, más clara y más fácil de usar para tus clientes.',
  },
  {
    title: 'Reservas y consultas',
    text: 'Botones de reserva por WhatsApp, formularios, cartas, horarios y mapas, para que tus clientes te encuentren con un solo toque.',
  },
  {
    title: 'Que te encuentren',
    text: 'Páginas rápidas y bien construidas, con lo básico de SEO, y ayuda para configurar tu Perfil de Empresa en Google.',
  },
]

export const workSteps = [
  { title: 'Hablamos', text: 'Una charla tranquila y sin compromiso sobre tu negocio, tus clientes y lo que necesitas.' },
  { title: 'Diseño', text: 'Diseño tu web y te la enseño, para que puedas verla y opinar antes de construir nada.' },
  { title: 'Desarrollo', text: 'La construyo rápida, adaptada al móvil y accesible, y te mantengo al día durante el proceso.' },
  { title: 'Lanzamiento y soporte', text: 'La publicamos juntos. Te enseño a hacer cambios sencillos y sigo aquí si necesitas ayuda.' },
]

export const navLinks = [
  { label: 'Servicios' },
  { label: 'Sobre mí' },
  { label: 'Proyectos' },
  { label: 'Experiencia' },
  { label: 'Habilidades' },
  { label: 'Contacto' },
]

export const projects = [
  {
    // Topo Tipi
    badge: 'Proyecto para cliente',
    type: 'Web para cliente · Alquiler de tiendas campana para fiestas, Costa Daurada',
    description:
      'Una web de reservas trilingüe para un pequeño negocio de alquiler de tiendas campana en Albinyana. Responde a las dudas de los clientes antes de que pregunten, calcula al instante el precio según la población y convierte las visitas en reservas con un mensaje de WhatsApp ya escrito, en ordenador y en móvil.',
    highlights: [
      'Una calculadora de precios al instante: 25 poblaciones en cuatro zonas de entrega, con el precio, la reserva y la fianza',
      'Un formulario que escribe toda la solicitud en WhatsApp, así el cliente solo tiene que enviarla, sin servidor',
      'Totalmente trilingüe: inglés, castellano y catalán, incluidos la calculadora y el mensaje de WhatsApp',
      'Planos a escala en SVG, una lista de comprobación y una tabla de fianza clara para evitar sorpresas',
      'Un topo dibujado a mano que entra caminando en la tienda del logo, respetando la opción de reducir el movimiento',
    ],
    liveLabel: 'Ver web en vivo',
  },
  {
    // Brisa Brunch Club
    badge: 'Concepto de diseño destacado',
    type: 'Concepto de diseño · Brunch frente al mar, Salou',
    description:
      'Una web cálida y editorial para un brunch ficticio frente al mar en la Costa Daurada. Paleta de terracota y salvia, titulares en Playfair Display, una carta con filtros, una galería de ambiente y reservas fáciles por WhatsApp, pensada para que se sienta como una mañana soleada junto al mar, en ordenador y en móvil.',
    highlightsLabel: 'Decisiones de diseño',
    highlights: [
      'Una paleta de terracota, arena y salvia inspirada en la costa mediterránea, para que la web se sienta como el lugar',
      'Titulares en Playfair Display con texto en DM Sans: editorial y cálido, pero fácil de leer en el móvil a pleno sol',
      'Horarios, ubicación y un botón de «Reservar por WhatsApp» siempre a un toque, porque así reservan de verdad los clientes en España',
      'Una carta con filtros, precios y etiquetas de dieta, para que los clientes decidan antes de llegar',
      'Una versión móvil propia con barra de navegación inferior, para navegar cómodamente con una mano',
    ],
    liveLabel: 'Ver diseño en vivo',
  },
  {
    // Aura Coastal Studio
    type: 'Concepto de diseño · Estudio de peluquería, piel y bienestar, Costa Brava',
    description:
      'Una web serena para un estudio ficticio de peluquería, piel y bienestar en Cadaqués. Tonos lino y arena, tipografía serif elegante, una carta de tratamientos clara con precios y duración, opiniones de clientes y un servicio de WhatsApp bilingüe, pensada como un refugio tranquilo junto al mar, en ordenador y en móvil.',
    previewAlt: 'Diseño web de Aura Coastal Studio: portada, carta de servicios, filosofía, opiniones y ubicación',
    liveLabel: 'Ver diseño completo',
  },
  {
    // Moon Care
    type: 'NASA Space Apps Challenge 2026 · Barcelona · Equipo de cinco',
    description:
      'En la Luna, una evacuación tarda días y la conexión con la Tierra se corta, así que la tripulación tiene que cuidar de su propia salud. Moon Care es un software de monitorización de salud para esa tripulación: un panel tranquilo que reúne análisis de sangre reales de astronautas, datos de radiación de la ISS y lecturas de dispositivos, explica cada valor con palabras sencillas y avisa cuando algo está fuera de rango.',
    role: 'Desarrolladora frontend. Construí la interfaz en React y TypeScript con otra persona del equipo, junto a dos personas de backend y otra responsable de los datos médicos.',
    highlights: [
      '35 parámetros de salud; cada uno explica cómo medirlo, por qué importa y qué hacer, con su fuente',
      '22 reglas de alerta, algunas personalizadas según la referencia de 28 días de cada tripulante',
      'Un agente de voz guía al oficial médico, paso a paso, por la propia Lista de Comprobación Médica de la ISS de la NASA',
      'Pensado para trabajar sin conexión: el servidor lunar funciona solo y se sincroniza con la Tierra al recuperar el contacto',
      'Rutinas diarias tranquilas: registro de ánimo, fuente de hidratación, respiración guiada y una guía de ejercicios',
    ],
    liveLabel: 'Demo en vivo',
  },
  {
    // AgriStat
    type: 'Telemetría meteorológica en directo y asesor con IA para agricultores · Cataluña',
    description:
      'Los agricultores necesitan información meteorológica rápida y fiable para decidir cuándo regar. AgriStat convierte datos del tiempo en directo en una telemetría clara: toca un campo en un mapa satelital para ver temperatura, humedad, viento, lluvia y evapotranspiración, sigue la evolución en el tiempo y pide consejo a un asistente con IA basado en esos datos.',
    highlights: [
      'Elige cualquier campo de Cataluña en un mapa satelital interactivo',
      'Lecturas en directo de temperatura, humedad, viento, lluvia y demanda hídrica (ET₀)',
      'Gráficos de balance hídrico desde 2 semanas hasta 10 años de historial',
      'Un asistente con IA responde preguntas como «¿Debo regar mañana?» usando datos en directo',
      'Interfaz totalmente trilingüe: catalán, castellano e inglés',
    ],
    liveLabel: 'Demo en vivo',
  },
  {
    // Weather App
    type: 'React · Tiempo en directo y previsión a 5 días',
    description:
      'Una app del tiempo limpia y adaptable: busca cualquier ciudad para ver las condiciones actuales, la humedad y el viento, además de una previsión de cinco días con máximas y mínimas. Hecha en React con una API meteorológica en directo, un diseño suave de cristal esmerilado y de código abierto en GitHub.',
    liveLabel: 'Demo en vivo',
  },
  {
    // UKSEDS
    type: 'Desarrolladora frontend voluntaria · Diciembre 2025 – Actualidad',
    description:
      'Me encargo de que la parte digital de la organización nacional de estudiantes del espacio del Reino Unido funcione sin problemas. Mantengo y actualizo la web de UKSEDS en WordPress, creo y publico eventos en la plataforma de socios Raklet y doy soporte técnico de primer nivel al equipo de voluntarios. En la foto: el equipo en la National Student Space Conference 2026.',
  },
]

export const journey = [
  {
    period: '2026 – Actualidad',
    title: 'Responsable de Barcelona Connect',
    place: 'SWAN · Space Women Alliance',
    text: 'Reúno a mujeres que trabajan en la industria espacial, o sienten curiosidad por ella, organizando los eventos Barcelona Connect dos veces al año. Defensora apasionada de más mujeres en la tecnología y el espacio.',
  },
  {
    period: 'Diciembre 2025 – Actualidad',
    title: 'Desarrolladora frontend voluntaria',
    place: 'UKSEDS · UK Students for the Exploration and Development of Space',
    text: 'Mantengo y actualizo la web en WordPress, publico eventos en Raklet y ayudo al equipo con la tecnología del día a día, además de diseñar y construir mis propias webs.',
  },
  {
    period: 'Noviembre 2026',
    title: 'NASA Space Apps Challenge',
    place: 'Barcelona',
    text: 'Creé Moon Care con un equipo de cinco personas en 48 horas: software de monitorización de salud para tripulaciones lunares aisladas de la Tierra. Construí el frontend con otra persona del equipo. Reconocida con el certificado Galactic Problem Solver.',
  },
  {
    period: 'Octubre 2026',
    title: 'Graduada en SheCodes Front-End',
    place: 'Diploma de Desarrolladora Front-End Junior',
    text: 'Completé un programa intensivo de front-end con HTML, CSS, JavaScript y React, creando y publicando proyectos reales.',
  },
  {
    period: 'Últimos años',
    title: 'Profesora',
    place: 'España',
    text: 'Explicar ideas de forma sencilla, leer a la clase y adaptarme sobre la marcha. Enseñar es investigación de usuarios cada día.',
  },
  {
    period: 'Donde empezó todo',
    title: 'Buceadora profesional → Responsable de buceo y cumplimiento normativo',
    place: 'Por todo el mundo · Acuario público, Reino Unido',
    text: 'Empecé mi carrera buceando por todo el mundo, donde la comunicación clara, la planificación cuidadosa y la calma son fundamentales. De vuelta en el Reino Unido fui Responsable de Buceo y Cumplimiento Normativo en un acuario público, a cargo de la salud, la seguridad y el medio ambiente (HSE) en todas las actividades de buceo y del cumplimiento de los Códigos de Práctica Aprobados (ACOPs) del HSE británico para el buceo profesional.',
  },
]

export const strengths = [
  {
    title: 'Ojo para el detalle',
    text: 'Espaciado, alineación, contraste, textos. Los pequeños detalles son los que hacen que una web se sienta terminada.',
  },
  {
    title: 'Calma bajo presión',
    text: 'El buceo me enseñó a parar, evaluar y resolver problemas con método, incluso con una fecha límite encima.',
  },
  {
    title: 'Comunicación clara',
    text: 'Gracias a la docencia, sé explicar cada decisión a clientes, diseñadores y desarrolladores por igual.',
  },
  {
    title: 'Adaptabilidad',
    text: 'Nuevo país, nuevo equipo, nuevo proyecto. Empezar en un lugar desconocido es algo que he hecho muchas veces.',
  },
  {
    title: 'Responsabilidad y rigor',
    text: 'Como responsable de buceo y cumplimiento normativo, me encargaba de la seguridad de las operaciones. Aplico el mismo rigor a la accesibilidad, las pruebas y la calidad.',
  },
  {
    title: 'Organizada y con espíritu de comunidad',
    text: 'Organizar eventos para SWAN y UKSEDS significa coordinar personas, plazos y detalles, y asegurarme de que no se escape nada.',
  },
]

export const skillGroups = [
  {
    title: 'Frontend',
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Diseño responsive', 'Accesibilidad'],
  },
  {
    title: 'Diseño UI',
    skills: ['Figma', 'Wireframes', 'Prototipado', 'Sistemas de diseño', 'Tipografía', 'Color y composición', 'Visualización de datos'],
  },
  {
    title: 'APIs, herramientas y flujo de trabajo',
    skills: ['APIs REST', 'Integración de APIs de IA', 'Mapas con Leaflet', 'WordPress', 'Git y GitHub', 'Netlify / Vercel', 'VS Code y DevTools'],
  },
]
