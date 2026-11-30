// Google Analytics 4, loaded only after the visitor accepts cookies (GDPR).
// Set your Measurement ID in data.js (profile.gaMeasurementId), e.g. 'G-ABC123XYZ'.
import { profile } from './data'

const KEY = 'cookie-consent' // 'granted' | 'denied'
const id = profile.gaMeasurementId

export const analyticsEnabled = Boolean(id)
export const getConsent = () => localStorage.getItem(KEY)

let loaded = false
function load() {
  if (loaded || !id) return
  loaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments) // gtag expects the arguments object
  }
  window.gtag('js', new Date())
  window.gtag('config', id, { anonymize_ip: true })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
  document.head.appendChild(s)
}

export function setConsent(value) {
  localStorage.setItem(KEY, value)
  if (value === 'granted') load()
  else if (loaded) window.location.reload() // stop tracking straight away
}

// Call once on start-up: loads GA if the visitor already said yes
export function initAnalytics() {
  if (getConsent() === 'granted') load()
}

// Records an event (does nothing unless GA is loaded)
export function track(event, params = {}) {
  if (loaded && window.gtag) window.gtag('event', event, params)
}
