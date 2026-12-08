import { useEffect, useRef, useState } from 'react'

const storageKey = 'ssdcontrol-cookie-preferences'
// Bei neuen oder geänderten optionalen Diensten die Version erhöhen.
const policyVersion = 1

// Neue Dienste erst nach ihrer Beschreibung und einer passenden Einwilligungsprüfung aktivieren.
const optionalServices: ReadonlyArray<{ id: string; name: string; description: string }> = []

function readSelection(): string[] | null {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (saved?.version !== policyVersion || !Array.isArray(saved.services)) return null
    return optionalServices.filter(service => saved.services.includes(service.id)).map(service => service.id)
  } catch {
    return null
  }
}

export function CookieBanner({ settingsRequested, onClose }: { settingsRequested: boolean; onClose: () => void }) {
  const [visible, setVisible] = useState(false)
  const [settings, setSettings] = useState(false)
  const [selected, setSelected] = useState<string[]>([])
  const heading = useRef<HTMLHeadingElement>(null)
  const showSettings = settings || settingsRequested

  useEffect(() => {
    const saved = readSelection()
    setVisible(saved === null)
    setSelected(saved ?? [])
  }, [])

  useEffect(() => {
    if (showSettings) heading.current?.focus()
  }, [showSettings])

  function save(services: string[]) {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ version: policyVersion, services }))
    } catch {
      // Die Auswahl schließt das Banner auch bei gesperrtem Browserspeicher.
    }
    setSelected(services)
    setVisible(false)
    setSettings(false)
    onClose()
  }

  if (!visible && !settingsRequested) return null

  return <aside className="cookie-notice" aria-labelledby="cookie-notice-title">
    <h2 id="cookie-notice-title" ref={heading} tabIndex={-1}>{showSettings ? 'Cookie-Einstellungen' : 'Cookies und Datenschutz'}</h2>
    <p>Wir speichern Ihre Auswahl im Browser. Derzeit verwendet SSDcontrol keine optionalen Cookies für Statistik, Werbung oder externe Inhalte. <a href="/datenschutz#cookies">Datenschutzerklärung</a></p>
    {showSettings && <div className="cookie-options">
      <label><input type="checkbox" checked disabled /> <span><strong>Notwendig</strong><small>Speichert Ihre Cookie-Auswahl für spätere Besuche.</small></span></label>
      {optionalServices.map(service => <label key={service.id}>
        <input type="checkbox" checked={selected.includes(service.id)} onChange={event => {
          const checked = event.currentTarget.checked
          setSelected(previous => checked ? [...previous, service.id] : previous.filter(id => id !== service.id))
        }} />
        <span><strong>{service.name}</strong><small>{service.description}</small></span>
      </label>)}
    </div>}
    <div className="cookie-actions">
      <button className="button nav-cta" type="button" onClick={() => save([])}>Nur notwendige</button>
      <button className="button nav-cta" type="button" onClick={() => save(optionalServices.map(service => service.id))}>Alle akzeptieren</button>
      {showSettings ? <button className="button nav-cta" type="button" onClick={() => save(selected)}>Auswahl speichern</button>
        : <button className="button nav-cta" type="button" onClick={() => setSettings(true)}>Einstellungen</button>}
    </div>
  </aside>
}
