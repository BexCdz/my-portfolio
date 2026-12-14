// All personal content lives here. Edit this file to update the site.

export const profile = {
  name: 'Rebecca Sarah Pearce',
  shortName: 'Rebecca Pearce',
  firstName: 'Rebecca',
  role: 'Frontend Developer',
  location: 'Based near Barcelona, Spain · Open to remote',
  email: 'rspearce92@gmail.com',
  whatsapp: '+34711030502', // shown as a WhatsApp chat button (leave empty to hide)
  gaMeasurementId: '', // TODO: your Google Analytics 4 ID, e.g. 'G-ABC123XYZ' (turns on analytics + cookie banner)
  github: 'https://github.com/BexCdz',
  linkedin: 'https://www.linkedin.com/in/rebecca-sarah-pearce-607b90131/',
  cvUrl: '/cv.pdf', // not shown on the site for now (Download CV button removed)
  photo: '/images/rebecca-steps.webp',
  avatar: '/images/rebecca-casual.webp', // small face crop for the hero badge
  contactPhoto: '/images/rebecca-avatar-portrait.webp',
}

export const certificates = [
  {
    title: 'Junior Front-End Developer',
    issuer: 'SheCodes Front-End',
    date: 'October 2026',
    detail: 'Verified diploma · HTML, CSS, JavaScript, React',
    image: '/images/cert-shecodes-frontend.webp',
  },
  {
    title: 'Galactic Problem Solver',
    issuer: 'NASA Space Apps Challenge',
    date: 'November 2026',
    detail: 'Certificate of participation · Barcelona',
    image: '/images/cert-nasa-space-apps-2026.webp',
  },
]

export const services = [
  {
    title: 'A new website',
    text: 'A beautiful, custom website designed around your business and your customers. Looks great on phones from day one.',
  },
  {
    title: 'A website refresh',
    text: 'Give an outdated site a modern look that is faster, clearer and easier for customers to use.',
  },
  {
    title: 'Bookings & enquiries',
    text: 'WhatsApp booking buttons, contact forms, menus, opening hours and maps, so customers can reach you in one tap.',
  },
  {
    title: 'Get found locally',
    text: 'Fast, well-built pages with search-engine basics, plus help setting up your Google Business Profile.',
  },
]

export const workSteps = [
  { title: 'Chat', text: 'A relaxed, no-pressure conversation about your business, your customers and what you need.' },
  { title: 'Design', text: 'I design your site and share it with you, so you can see and shape it before anything is built.' },
  { title: 'Build', text: 'I build it to be fast, mobile-friendly and accessible, and keep you updated along the way.' },
  { title: 'Launch & support', text: 'We go live together. I show you how to make simple updates, and I am here if you need help.' },
]

export const navLinks = [
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

// image: put screenshots in public/images/ and set e.g. '/images/my-site.webp'
// liveUrl / githubUrl: set to null to hide a link
// featured: shows full width with a screenshot gallery (gallery[0] is the main image)
export const projects = [
  {
    featured: true,
    badge: 'Client project',
    title: 'Topo Tipi',
    type: 'Client website · Bell tent party hire, Costa Daurada',
    description:
      'A trilingual booking website for a small bell tent hire business based in Albinyana. It answers customers’ questions before they ask, prices any party instantly by town, and turns visitors into bookings with a pre-written WhatsApp message, on desktop and mobile.',
    highlights: [
      'An instant price calculator: 25 towns mapped to four delivery zones, showing the hire price, booking fee and deposit',
      'A booking form that writes the whole request into WhatsApp, so the customer just presses send, with no back-end needed',
      'Fully trilingual: English, Spanish and Catalan, including the calculator and the WhatsApp message',
      'To-scale SVG floor plans, a pre-booking checklist and a clear deposit table to set expectations',
      'A hand-drawn mole mascot (“topo” means mole) who walks into the logo tent, with full reduced-motion support',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'SVG', 'i18n', 'Schema.org', 'Netlify'],
    // Live, scaled-down preview of the case study page
    previewUrl: '/designs/topo-tipi/index.html',
    liveUrl: 'https://topotipi.netlify.app/',
    liveLabel: 'Visit Live Site',
    githubUrl: null,
  },
  {
    featured: true,
    badge: 'Featured design concept',
    title: 'Brisa Brunch Club',
    type: 'Design concept · Beachfront brunch café, Salou',
    description:
      'A warm, editorial website concept for a fictional beachfront brunch café on the Costa Daurada. Terracotta and sage palette, Playfair Display headlines, a filterable menu, an atmosphere gallery and easy WhatsApp booking, designed to feel like a sunny morning by the sea, on desktop and mobile.',
    highlightsLabel: 'Design decisions',
    // TODO: tweak these in your own words
    highlights: [
      'A terracotta, sand and sage palette taken from the Mediterranean coast, so the site feels like the place itself',
      'Playfair Display headlines with DM Sans body text: editorial and warm, but easy to read on a phone in the sun',
      'Opening hours, location and a “Book via WhatsApp” button kept one tap away, because that is how local customers in Spain actually book',
      'A filterable menu with prices and dietary tags, so visitors can decide before they arrive',
      'A dedicated mobile layout with a bottom navigation bar, so it is easy to browse one-handed',
    ],
    stack: ['Google Stitch', 'Tailwind CSS', 'HTML', 'Responsive design', 'UI design'],
    // Shows a live, scaled-down preview of the page itself
    previewUrl: '/designs/brisa-brunch-club/index.html',
    previewMobile: '/designs/brisa-brunch-club/images/mobile-full.webp', // tall full-page mobile screenshot
    liveUrl: '/designs/brisa-brunch-club/index.html',
    liveLabel: 'View Live Design',
    githubUrl: null,
  },
  {
    title: 'Aura Coastal Studio',
    type: 'Design concept · Hair, skin & wellness studio, Costa Brava',
    description:
      'A serene website concept for a fictional hair, skin and wellness studio in Cadaqués. Soft linen and sand tones, elegant serif type, a clear menu of treatments with prices and timings, client reviews and a bilingual WhatsApp concierge, designed to feel like a calm retreat by the sea, on desktop and mobile.',
    stack: ['Google Stitch', 'UI design', 'Responsive design', 'Branding'],
    // Full-page screenshots: they scroll on hover (desktop in the frame, mobile in the phone)
    previewImage: '/designs/aura-coastal-studio/desktop-full.webp',
    previewAlt: 'Aura Coastal Studio website design: hero, menu of services, philosophy, reviews and location sections',
    previewMobile: '/designs/aura-coastal-studio/mobile-full.webp',
    liveUrl: '/designs/aura-coastal-studio/desktop-full.webp',
    liveLabel: 'View Full Design',
    githubUrl: null,
  },
  {
    featured: true,
    title: 'Moon Care',
    type: 'NASA Space Apps Challenge 2026 · Barcelona · Team of five',
    description:
      'On the Moon, evacuation takes days and the link with Earth drops, so the crew has to watch its own health. Moon Care is health-monitoring software for that crew: one calm panel brings together real astronaut blood tests, ISS radiation data and wearable readings, explains every value in plain words, and alerts the crew when something is out of range.',
    role: 'Frontend developer. I co-built the React and TypeScript interface with one other developer, working alongside two backend developers and a teammate leading the medical data.',
    highlights: [
      '35 health parameters, each explaining how to measure it, why it matters and what to do, with its source',
      '22 alert rules, some personalised to each crew member’s own 28-day baseline',
      'A voice agent guides the medical officer through NASA’s own ISS Medical Checklist, step by step',
      'Built for a lost link: the Moon server works alone and syncs with Earth when contact returns',
      'Calm daily routines: mood check-in, hydration fountain, guided breathing and an exercise guide',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'CSS', 'ElevenLabs voice agent', 'FastAPI', 'PostgreSQL'],
    gallery: [
      { src: '/images/mooncare/crew-select.webp', alt: 'Moon Care sign-in: choose your crew profile over a glowing lunar horizon' },
      { src: '/images/mooncare/dashboard.webp', alt: 'Moon Care dashboard: daily greeting, vitals summary, heart-rate ring and mood check-in' },
      { src: '/images/mooncare/telemetry.webp', alt: 'Daily care cards and morning telemetry with alerts for blood glucose, sleep and chloride' },
      { src: '/images/mooncare/hydration.webp', alt: 'Animated hydration fountain that fills as the crew member drinks towards their daily goal' },
      { src: '/images/mooncare/breathing.webp', alt: 'Guided breathing exercise with a hot-air balloon that floats away when finished' },
      { src: '/images/mooncare/exercise.webp', alt: 'Animated exercise guide showing a squat with the muscles working highlighted' },
      { src: '/images/mooncare/alert.webp', alt: 'Glucose out-of-range alert explaining the reading and what to do next' },
    ],
    liveUrl: 'https://mooncare.netlify.app',
    githubUrl: 'https://github.com/adoviguerav/mooncare',
    videoUrl: 'https://youtu.be/foIDVNHF9cc',
  },
  {
    featured: true,
    title: 'AgriStat',
    type: 'Live weather telemetry & AI advisor for farmers · Catalonia',
    description:
      'Farmers need quick, trustworthy weather insight to decide when to irrigate. AgriStat turns live weather data into clear telemetry: tap a field on a satellite map to see temperature, humidity, wind, rainfall and evapotranspiration, follow the trends over time, and ask an AI assistant for advice grounded in that live data.',
    highlights: [
      'Pick any field in Catalonia on an interactive satellite map',
      'Live readings for temperature, humidity, wind, rainfall and ET₀ water demand',
      'Water-balance charts from 2 weeks up to 10 years of history',
      'AI assistant answers questions like “Should I water tomorrow?” using live data',
      'Fully trilingual interface: Catalan, Spanish and English',
    ],
    stack: ['Weather APIs', 'AI API', 'Leaflet maps', 'Data visualisation', 'i18n'], // TODO: add your framework, e.g. React
    gallery: [
      { src: '/images/agristat/map.webp', alt: 'AgriStat map view: satellite map of Catalonia with a selected field and an Explore telemetry button' },
      { src: '/images/agristat/live-telemetry.webp', alt: 'Live telemetry cards showing temperature, humidity, wind speed, rainfall and evapotranspiration' },
      { src: '/images/agristat/water-balance.webp', alt: 'Accumulated water balance chart combining rainfall, ET₀ and temperature over two weeks' },
      { src: '/images/agristat/ai-answer.webp', alt: 'AgriStat Bot answering “Should I water tomorrow?” using the local forecast' },
      { src: '/images/agristat/ai-questions.webp', alt: 'AgriStat Bot with suggested questions for farmers' },
      { src: '/images/agristat/et-breakdown.webp', alt: 'Evapotranspiration breakdown panel with crop water demand calculator' },
    ],
    liveUrl: '#', // TODO
    githubUrl: '#', // TODO
  },
  {
    title: 'Weather App',
    type: 'React · Live weather & 5-day forecast',
    description:
      'A clean, responsive weather app: search any city for live conditions, humidity and wind, plus a five-day forecast with highs and lows. Built in React with a live weather API, a soft frosted-glass design, and open-sourced on GitHub.',
    stack: ['React', 'JavaScript', 'Weather API', 'CSS', 'Netlify'],
    // Portrait phone screenshots are shown side by side as phone mockups
    screens: [
      { src: '/images/weather-app/barcelona.webp', alt: 'Weather app showing Barcelona: 13°C, few clouds, with a five-day forecast' },
      { src: '/images/weather-app/chester.webp', alt: 'Weather app showing Chester: 6°C, clear night sky, with a five-day forecast' },
    ],
    liveUrl: '#', // TODO: your Netlify link
    githubUrl: '#', // TODO: your GitHub repo
  },
  {
    title: 'UKSEDS',
    type: 'Volunteer Frontend Developer · December 2025 – Present',
    description:
      'Keeping the digital side of the UK’s national student space organisation running smoothly. I maintain and update the UKSEDS WordPress website, create and publish events on the Raklet membership platform, and provide first-line technical support for the volunteer team. Pictured: the team at the National Student Space Conference 2026.',
    stack: ['WordPress', 'Raklet', 'Content management', 'Event publishing', 'Tech support'],
    image: '/images/ukseds-nssc-2026.webp',
    imageAlt: 'The UKSEDS team gathered on a grand staircase at the National Student Space Conference 2026',
    liveUrl: null,
    githubUrl: null,
  },
]

export const journey = [
  {
    period: '2026 – Present', // TODO: add the month you joined
    title: 'Barcelona Connect Lead',
    place: 'SWAN · Space Women Alliance',
    text: 'Bringing together women working in, or curious about, the space industry, hosting Barcelona Connect events twice a year. A passionate advocate for more women in tech and space.',
    image: '/images/rebecca-swan.webp',
    imageAlt: 'Rebecca in a striped jumper, glancing playfully at a poster of a woman astronaut at a SWAN event',
    imageAspect: 'aspect-[4/5]',
    imageWidth: 'max-w-xs',
  },
  {
    period: 'December 2025 – Present',
    title: 'Volunteer Frontend Developer',
    place: 'UKSEDS · UK Students for the Exploration and Development of Space',
    text: 'Maintaining and updating the WordPress website, publishing events on Raklet and supporting the team with day-to-day tech, alongside designing and building my own websites and interfaces.',
  },
  {
    period: 'November 2026',
    title: 'NASA Space Apps Challenge',
    place: 'Barcelona',
    text: 'Built Moon Care with a team of five in 48 hours: health-monitoring software for lunar crews cut off from Earth. I built the frontend with one other developer. Awarded the Galactic Problem Solver certificate.',
  },
  {
    period: 'October 2026',
    title: 'SheCodes Front-End Graduate',
    place: 'Junior Front-End Developer diploma',
    text: 'Completed an intensive front-end programme covering HTML, CSS, JavaScript and React, building and deploying real projects.',
  },
  {
    period: 'Recent years',
    title: 'Teacher',
    place: 'Spain',
    text: 'Explaining ideas simply, reading a room and adapting on the fly. Teaching is user research every single day.',
  },
  {
    period: 'Where it began',
    title: 'Professional Diver → Dive & Compliance Manager',
    place: 'Worldwide · Public aquarium, United Kingdom',
    text: 'Started my career diving all over the world, where clear communication, careful planning and a calm head really matter. Back in the UK I became Dive & Compliance Manager at a public aquarium, responsible for health, safety and environment (HSE) across all diving activities and for keeping operations compliant with the UK HSE Approved Codes of Practice (ACOPs) for diving at work.',
    image: '/images/rebecca-diving.webp',
    imageAlt: 'Rebecca in scuba gear, sitting at the water’s edge before a dive',
  },
]

export const strengths = [
  {
    title: 'A keen eye for detail',
    text: 'Spacing, alignment, contrast, copy. The small things are what make a site feel finished.',
  },
  {
    title: 'Calm under pressure',
    text: 'Diving taught me to slow down, assess and solve problems methodically, even against a deadline.',
  },
  {
    title: 'Clear communication',
    text: 'Teaching means I can talk through decisions with clients, designers and developers alike.',
  },
  {
    title: 'Adaptability',
    text: 'New country, new team, new codebase. Starting somewhere unfamiliar is something I have done many times.',
  },
  {
    title: 'Responsibility & compliance',
    text: 'As a dive and compliance manager I owned health and safety for diving operations. I bring the same rigour to accessibility, testing and quality.',
  },
  {
    title: 'Organised & community-minded',
    text: 'Planning events for SWAN and UKSEDS means juggling people, deadlines and details, and making sure nothing gets missed.',
  },
]

export const skillGroups = [
  {
    title: 'Frontend',
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Responsive design', 'Accessibility'],
  },
  {
    title: 'UI / Design',
    skills: ['Figma', 'Wireframing', 'Prototyping', 'Design systems', 'Typography', 'Colour & layout', 'Data visualisation'],
  },
  {
    title: 'APIs, Tools & Workflow',
    skills: ['REST APIs', 'AI API integration', 'Leaflet maps', 'WordPress', 'Git & GitHub', 'Netlify / Vercel', 'VS Code & DevTools'],
  },
]
