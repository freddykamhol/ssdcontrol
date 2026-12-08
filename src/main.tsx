import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import './style.css'
import { pagePath, Site } from './site'

const root = document.getElementById('root')!
const pathname = window.location.pathname
const site = <Site pathname={pathname} />

if (root.hasChildNodes()) {
  hydrateRoot(root, site)
} else {
  const page = pagePath(pathname)
  if (page === '/impressum') document.title = 'Impressum · SSDcontrol'
  if (page === '/datenschutz') document.title = 'Datenschutzerklärung · SSDcontrol'
  createRoot(root).render(site)
}
