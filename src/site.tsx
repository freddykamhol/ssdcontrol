import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Activity, Ambulance, Bell, Boxes, ChevronDown, CircleCheck, ClipboardList, Clock3, Cross, LayoutDashboard, MapPin, Menu, Pause, Play, Radio, School, Server, ShieldCheck, ShieldPlus, UserRound, Users, X } from 'lucide-react'
import { LegalPage } from './legal'
import { CookieBanner } from './cookies'

const endpoint = '/api/anfrage'
const links = [
  ['#alarmierung', 'Alarmierung'],
  ['#verwaltung', 'Verwaltung'],
  ['#integration', 'Integration'],
  ['#traeger', 'Für Schulträger'],
  ['#faq', 'FAQ'],
]

function Brand() {
  return <a className="brand" href="#start" aria-label="SSDcontrol Startseite"><span className="brand-icon"><Cross size={22} strokeWidth={2.5} /></span><span>SSD<span className="brand-light">control</span></span></a>
}

function Product({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return <div className={'product ' + className}>
    <div className="product-bar"><span><span className="product-mark"><Cross size={13} /></span> SSDcontrol</span><span>Illustrative Ansicht</span></div>
    <div className="product-body"><div className="product-title">{title}</div>{children}</div>
  </div>
}

function Overview() {
  return <div className="hero-art">
    <Product title="Einsatzübersicht" className="hero-product">
      <div className="app-rail" aria-hidden="true"><LayoutDashboard /><Bell /><Users /><ClipboardList /><Boxes /></div>
      <div className="overview">
        <div className="case">
          <div className="case-label"><span><Activity size={14} /> Einsatz läuft</span><small>Heute, 10:23 Uhr</small></div>
          <strong>Sturz in der Sporthalle</strong>
          <p><MapPin size={14} /> Sporthalle · Eingang Schulhof</p>
        </div>
        <div className="log-title">Alarmverlauf</div>
        <ul className="mini-log">
          <li><i className="log-red"><Bell size={14} /></i><span>Alarm ausgelöst<small>Sekretariat</small></span><time>10:23</time></li>
          <li><i><Radio size={14} /></i><span>Team A alarmiert<small>Über DIVERA</small></span><time>10:23</time></li>
          <li><i className="log-confirmed"><CircleCheck size={14} /></i><span>Team A übernimmt<small>Primäres Sanitätsteam</small></span><time>10:24</time></li>
        </ul>
      </div>
    </Product>
    <div className="hero-caption"><span><MapPin size={15} /> Sporthalle am Lindenhof</span><span>Fiktiver Beispieleinsatz</span></div>
  </div>
}

const steps = [
  { icon: Bell, role: 'Sekretariat', title: 'Einsatzstichwort wählen', text: 'Im Sportunterricht stürzt eine Schülerin. Die Lehrkraft meldet den Vorfall im Sekretariat. Das Sekretariat wählt das Stichwort „Sturz / Verletzung“, erfasst den Einsatzort und löst den Alarm aus.' },
  { icon: Radio, role: 'Primäres Team und Backup-Team', title: 'Sanitätsteam alarmieren', text: 'SSDcontrol alarmiert das vorgesehene Team über DIVERA. Team A übernimmt im Beispiel die Versorgung. Ist es nicht verfügbar, kann Team B als Backup übernehmen.' },
  { icon: School, role: 'Sekretariat', title: 'Hinweis zum Rettungsdienst prüfen', text: 'Je nach Stichwort zeigt SSDcontrol einen Hinweis an, den Rettungsdienst zu verständigen. Das Sekretariat prüft den Hinweis und verständigt den Rettungsdienst bei Bedarf selbst.' },
  { icon: MapPin, role: 'Einweiser und Sanitätsteam', title: 'Zufahrt und Versorgung parallel organisieren', text: 'Wird der Rettungsdienst verständigt, alarmiert SSDcontrol einen freien Backup-Sanitäter als Einweiser, sofern verfügbar.' },
  { icon: ClipboardList, role: 'SSDcontrol und Sanitätsteam', title: 'Einsatzverlauf dokumentieren', text: 'SSDcontrol protokolliert den Alarmverlauf. Anschließend ergänzt das Sanitätsteam seine eigene Einsatzdokumentation.' },
]

const arrivalSteps = [
  'Die Lehrkraft meldet den Sturz im Sekretariat.',
  'Das Sekretariat löst den Alarm aus. SSDcontrol alarmiert Team A über DIVERA.',
  'Team A geht zur Sporthalle und übernimmt die Versorgung.',
  'Das Sekretariat verständigt den Rettungsdienst. Ein freier Sanitäter aus Team B geht als Einweiser zum Schultor.',
  'Der Rettungsdienst trifft am Schultor ein. Der Einweiser empfängt ihn, während Team A weiter versorgt.',
]

const arrivalLabels = ['Vorfall melden', 'Team A alarmieren', 'Versorgung übernehmen', 'Einweiser zum Tor', 'Rettungsdienst empfangen']

function ArrivalDemo() {
  const [phase, setPhase] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const lastPhase = arrivalSteps.length - 1

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => {
      if (phase === lastPhase) setPlaying(false)
      else setPhase(phase + 1)
    }, 3300)
    return () => window.clearTimeout(timer)
  }, [phase, playing, lastPhase])

  function togglePlayback() {
    if (playing) {
      setPlaying(false)
      return
    }
    if (phase < 0 || phase === lastPhase) setPhase(0)
    setPlaying(true)
  }

  return <figure className="arrival-demo" data-reveal>
    <figcaption className="arrival-heading">
      <small>Draufsicht · Fiktives Beispiel</small>
      <h3>Von der Meldung bis zur Ankunft</h3>
    </figcaption>
    <div className="arrival-layout">
      <div className="arrival-map" data-phase={phase} aria-hidden="true">
        <div className="map-campus" />
        <div className="map-walk map-walk-main" />
        <div className="map-walk map-walk-gate" />
        <div className="map-landscaping" />
        <div className="arrival-location arrival-office"><School size={19} /><strong>Sekretariat</strong></div>
        <div className="arrival-location arrival-gym"><ShieldPlus size={19} /><strong>Sporthalle</strong></div>
        <div className="arrival-location arrival-gate"><MapPin size={16} /><strong>Schultor</strong></div>
        <div className="map-yard">Schulhof</div>
        <div className="arrival-road" />
        <div className="map-route" />
        <span className="arrival-marker arrival-teacher"><UserRound size={15} /> Lehrkraft</span>
        <span className="arrival-marker arrival-team-a">{phase === 1 ? <Bell size={14} /> : <ShieldPlus size={14} />} Team A</span>
        <span className="arrival-marker arrival-team-b"><MapPin size={14} /> {phase >= 3 ? 'Einweiser' : 'Team B'}</span>
        <span className="arrival-vehicle"><Ambulance size={24} /></span>
      </div>
      <div className="arrival-controls">
        <ol className="arrival-chapters">
          {arrivalLabels.map((label, index) => <li key={label}>
            <button type="button" aria-current={phase === index ? 'step' : undefined} onClick={() => {
              setPlaying(false)
              setPhase(index)
            }}><span>{index + 1}</span>{label}</button>
          </li>)}
        </ol>
        <p className="arrival-status" role="status">{phase < 0 ? 'Spielen Sie den Ablauf ab oder wählen Sie einen Schritt.' : arrivalSteps[phase]}</p>
        <button className="button primary demo-play" type="button" onClick={togglePlayback}>
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          {playing ? 'Pause' : phase === lastPhase ? 'Erneut abspielen' : phase < 0 ? 'Ablauf abspielen' : 'Weiter abspielen'}
        </button>
      </div>
    </div>
  </figure>
}

const features = [
  { icon: Users, title: 'Sanitäter und Lehrgänge verwalten', text: 'Teams zusammenstellen und auf einen Blick sehen, wer welche Qualifikation oder welchen Lehrgang abgeschlossen hat.' },
  { icon: ClipboardList, title: 'Einsätze dokumentieren', text: 'Automatisch erfasste Ereignisse und die Dokumentation des Sanitätsteams im selben Einsatz nachvollziehen.' },
  { icon: Boxes, title: 'Material verwalten', text: 'Bestände und Lagerorte prüfen und erkennen, wo Material nachgefüllt werden muss.' },
  { icon: LayoutDashboard, title: 'Für jede Rolle die passende Ansicht', text: 'Das Sekretariat startet die Alarmierung. Das Sanitätsteam findet seinen Einsatz, die Koordination behält Teams und Material im Blick.' },
]

function FeatureView({ index }: { index: number }) {
  if (index === 0) return <Product title="Teams und Qualifikationen">
    <div className="demo-row"><div className="avatar">LM</div><span><strong>Lea Mertens</strong><small>Team A · Ersthelferin</small></span><span className="pill pill-neutral">Lehrgang absolviert</span></div>
    <div className="demo-row"><div className="avatar">NS</div><span><strong>Noah Stein</strong><small>Team B · Ersthelfer</small></span><span className="pill pill-neutral">Lehrgang absolviert</span></div>
  </Product>
  if (index === 1) return <Product title="Einsatzprotokoll · Sporthalle">
    <div className="demo-row"><Clock3 size={20} /><span><strong>Alarm ausgelöst</strong><small>10:23 Uhr · Softwareprotokoll</small></span></div>
    <div className="demo-row"><ClipboardList size={20} /><span><strong>Dokumentation ergänzt</strong><small>11:05 Uhr · Sanitätsteam A</small></span></div>
  </Product>
  if (index === 2) return <Product title="Materialbestand">
    <div className="demo-row"><Boxes size={20} /><span><strong>Kühlkompressen</strong><small>Sporthalle · Sanitätsschrank</small></span><span className="pill red">0 von 4</span></div>
    <div className="demo-row"><Boxes size={20} /><span><strong>Verbandpäckchen</strong><small>Sekretariat · Notfalltasche</small></span><span className="pill pill-neutral">8 von 8</span></div>
  </Product>
  return <Product title="Startansicht nach Rolle">
    <div className="demo-row"><Bell size={19} /><span><strong>Sekretariat</strong><small>Stichwort und Einsatzort</small></span><span className="pill red">Alarm auslösen</span></div>
    <div className="demo-row"><ShieldPlus size={19} /><span><strong>Sanitätsteam</strong><small>Aktueller Einsatz</small></span></div>
    <div className="demo-row"><LayoutDashboard size={19} /><span><strong>Koordination</strong><small>Teams, Lehrgänge und Material</small></span></div>
  </Product>
}

function Inquiry() {
  const [status, setStatus] = useState('')
  const [pending, setPending] = useState(false)
  const [sent, setSent] = useState(false)
  const [available, setAvailable] = useState<boolean | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch(endpoint, { signal: controller.signal })
      .then(async response => response.ok && (await response.json()).available === true)
      .then(setAvailable)
      .catch(() => {
        if (!controller.signal.aborted) setAvailable(false)
      })
    return () => controller.abort()
  }, [])
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!available || pending) return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setPending(true)
    setSent(false)
    setStatus('')
    try {
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      const result = await response.json()
      if (!response.ok || result.sent !== true) {
        setStatus(result.error || 'Die Anfrage konnte nicht übermittelt werden.')
        return
      }
      form.reset()
      setSent(true)
      setStatus('Ihre Anfrage wurde übermittelt.')
    } catch {
      setStatus('Die Anfrage konnte nicht übermittelt werden. Bitte versuchen Sie es erneut.')
    } finally {
      setPending(false)
    }
  }
  return <section className="inquiry section" id="anfrage">
    <div className="wrap inquiry-grid">
      <div><p className="eyebrow"><span /> Für Schulen und öffentliche Einrichtungen</p><h2>SSDcontrol für<br /> Ihre Einrichtung.</h2><p className="inquiry-lead">Beschreiben Sie kurz, wie Ihr Schulsanitätsdienst organisiert ist und welche Funktionen Sie benötigen.</p><div className="price">Preis auf Anfrage</div>
      </div>
      <form className="form" data-reveal onSubmit={submit}>
        <h3>Angebot anfragen</h3>
        <label>Einrichtung<input required name="einrichtung" autoComplete="organization" maxLength={200} /></label>
        <div className="form-row">
          <label>Name<input required name="name" autoComplete="name" maxLength={120} /></label>
          <label>Dienstliche E-Mail<input required name="email" type="email" autoComplete="email" maxLength={254} /></label>
        </div>
        <label>Nachricht <span>(optional)</span><textarea name="nachricht" rows={3} maxLength={2500} aria-describedby="message-note" /></label>
        <p className="form-note" id="message-note">Bitte geben Sie keine Einsatz- oder Patientendaten ein.</p>
        <p className="form-note" id="inquiry-privacy">Wir verwenden Ihre Angaben, um Ihre Anfrage zu bearbeiten und zu beantworten. <a href="/datenschutz#anfragen">Datenschutzerklärung</a></p>
        <label className="privacy-check"><input type="checkbox" required name="datenschutz" value="yes" aria-describedby="inquiry-privacy" /> Ich habe den Datenschutzhinweis zur Bearbeitung meiner Anfrage zur Kenntnis genommen.</label>
        {available === false && <p className="form-note unavailable" id="delivery-note">Der Online-Versand ist derzeit nicht verfügbar. Sie erreichen uns per <a href="mailto:info@katechnologies.de">E-Mail</a>.</p>}
        <button className="button primary" disabled={!available || pending} aria-describedby={available === false ? 'delivery-note' : undefined}>{pending ? 'Wird gesendet …' : 'Angebot anfragen'}</button>
        <noscript><p className="form-note">Für das Online-Formular ist JavaScript erforderlich. Sie erreichen uns per <a href="mailto:info@katechnologies.de">E-Mail</a>.</p></noscript>
        <p className={sent ? 'success' : 'form-error'} role="status">{status}</p>
      </form>
    </div>
  </section>
}

const questions = [
  ['Wie kann ich den Schulsanitätsdienst an meiner Schule organisieren?', 'SSD steht für Schulsanitätsdienst. Mit SSDcontrol sehen Sie an einem Ort, wer zum Team gehört, welche Einsätze dokumentiert wurden und welches Erste-Hilfe-Material fehlt. Das Sekretariat kann von dort das zuständige Team alarmieren.'],
  ['Wie rufe ich die Schulsanitäter, wenn sich jemand verletzt?', 'Das Sekretariat wählt aus, was passiert ist, gibt den Einsatzort an und löst den Alarm aus. SSDcontrol alarmiert das vorgesehene Team über DIVERA. Ist Team A nicht verfügbar, kann ein Ersatzteam übernehmen.'],
  ['Bekommen die Schulsanitäter den Alarm auf ihr Handy?', 'Die Alarmierung läuft derzeit über DIVERA 24/7. Die Schulsanitäter erhalten den Alarm entsprechend der Einrichtung des DIVERA-Kontos. Eine eigene Alarmierung für SSDcontrol ist in Entwicklung.'],
  ['Ruft SSDcontrol den Rettungsdienst automatisch?', 'Nein. Je nach Einsatzstichwort zeigt SSDcontrol einen Hinweis an. Das Sekretariat entscheidet und ruft bei Bedarf selbst den Rettungsdienst. Falls verfügbar, kann ein freier Sanitäter aus dem Ersatzteam als Einweiser zum Schultor gehen.'],
  ['Wie schreibe ich ein Einsatzprotokoll für den Schulsanitätsdienst?', 'SSDcontrol protokolliert den Alarmverlauf. Das Sanitätsteam ergänzt anschließend seine eigene Einsatzdokumentation. So lässt sich später nachvollziehen, was die Software erfasst und was das Team dokumentiert hat.'],
  ['Wie behalte ich Schulungen und den Inhalt des Erste-Hilfe-Schranks im Blick?', 'Ja. Sie können sehen, wer zu welchem Team gehört und welche Lehrgänge abgeschlossen wurden. Die Materialübersicht zeigt Bestände und Lagerorte, etwa für Verbandmaterial im Sanitätsraum oder Kühlkompressen in der Sporthalle.'],
  ['Wo stehen die Server und welche Angaben kann der Schulträger anfragen?', 'Die SSDcontrol-Server stehen in Frankfurt am Main. Schulträger können mit der Angebotsanfrage auch Angaben zum Datenschutz, zur Auftragsverarbeitung, zur IT-Sicherheit und zu Vergabeunterlagen anfragen.'],
  ['Was kostet die Software für den Schulsanitätsdienst?', 'Der Preis ist auf Anfrage. Geben Sie im Formular Ihre Einrichtung und Ihre dienstliche E-Mail-Adresse an. In der Nachricht können Sie ergänzen, welche Funktionen oder Unterlagen Sie benötigen.'],
]

function Faq() {
  return <section className="section faq" id="faq" aria-labelledby="faq-title">
    <div className="wrap faq-grid">
      <div>
        <p className="eyebrow"><span /> Häufige Fragen</p>
        <h2 id="faq-title">SSDcontrol im Schulalltag</h2>
        <p>Antworten für Lehrkräfte, Sekretariate, Schulleitungen und Schulträger.</p>
      </div>
      <div className="faq-questions" data-reveal>
        {questions.map(([question, answer]) => <details key={question}>
          <summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary>
          <p>{answer}</p>
        </details>)}
      </div>
    </div>
  </section>
}

function App() {
  const [menu, setMenu] = useState(false)
  const [cookieSettings, setCookieSettings] = useState(false)
  const cookieButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
      .filter(element => element.getBoundingClientRect().top >= window.innerHeight)
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.setAttribute('data-reveal-state', 'shown')
        observer.unobserve(entry.target)
      }
    }, { threshold: .01 })

    for (const element of targets) {
      element.setAttribute('data-reveal-state', 'pending')
      observer.observe(element)
    }
    return () => {
      observer.disconnect()
      targets.forEach(element => element.removeAttribute('data-reveal-state'))
    }
  }, [])
  return <>
    <a className="skip" href="#inhalt">Zum Inhalt springen</a>
    <header id="start" className="site-header">
      <div className="wrap header-inner">
        <Brand />
        <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-label={menu ? 'Menü schließen' : 'Menü öffnen'} aria-expanded={menu} aria-controls="navigation">{menu ? <X /> : <Menu />}</button>
        <nav id="navigation" className={menu ? 'open' : ''} aria-label="Hauptnavigation" onKeyDown={event => {
          if (event.key === 'Escape' && menu) {
            setMenu(false)
            document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus()
          }
        }}>
          {links.map(([href, label]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>)}
          <a className="button nav-cta" href="#anfrage" onClick={() => setMenu(false)}>Angebot anfragen</a>
        </nav>
      </div>
    </header>
    <main id="inhalt">
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Software für Schulsanitätsdienste</p>
            <h1>Den <span className="hero-word">Schulsanitäts&shy;dienst</span> <span className="hero-accent">im Griff.</span></h1>
            <p className="hero-subtitle">Vom ersten Alarm bis zur Materialkontrolle.</p>
            <p className="hero-description">SSDcontrol ist die Software für den Schulsanitätsdienst. Alarmieren Sie Ihr Team, dokumentieren Sie Einsätze und behalten Sie Lehrgänge und Erste-Hilfe-Material im Blick.</p>
            <div className="actions"><a className="button primary" href="#anfrage">Angebot anfragen</a><a className="secondary" href="#alarmierung">Alarmablauf ansehen <ChevronDown size={16} /></a></div>
            <p className="hero-price">Preis auf Anfrage</p>
          </div>
          <Overview />
        </div>
      </section>
      <section className="pilot" aria-labelledby="pilot-title">
        <div className="wrap pilot-inner">
          <School size={23} aria-hidden="true" />
          <div>
            <h2 id="pilot-title">Im Praxistest in Salzhemmendorf</h2>
            <p>SSDcontrol wird derzeit an der Schule am Kanstein, der Kooperativen Gesamtschule Salzhemmendorf, getestet.</p>
          </div>
        </div>
      </section>
      <section className="section alarm" id="alarmierung">
        <div className="wrap alarm-grid">
          <div className="alarm-intro" data-reveal>
            <p className="eyebrow"><span /> Intelligente Alarmierung</p>
            <h2>Wer übernimmt, wenn es darauf ankommt?</h2>
            <p>Am Beispiel eines Sturzes im Sportunterricht zeigt sich, wie Sekretariat, Sanitätsteam und Einweiser zusammenarbeiten.</p>
            <div className="scenario"><MapPin size={21} /><div><strong>Beispiel · Sturz im Sportunterricht</strong><small>Sporthalle am Lindenhof · fiktiver Einsatz</small></div></div>
          </div>
          <ol className="timeline">
            {steps.map(({ icon: Icon, role, title, text }, index) => <li key={title} data-reveal>
              <span className="timeline-icon"><Icon size={20} /></span>
              <div><p className="step-role">{index + 1}. {role}</p><h3>{title}</h3><p>{text}</p>
              {index === 3 && <div className="parallel"><div><ShieldPlus size={19} /><span><strong>Versorgung</strong><small>Team A hilft in der Sporthalle.</small></span></div><div><MapPin size={19} /><span><strong>Einweisung</strong><small>Ein freier Sanitäter aus Team B wartet am Schulhoftor.</small></span></div></div>}</div>
            </li>)}
          </ol>
        </div>
        <div className="wrap"><ArrivalDemo /></div>
      </section>
      <section className="integration" id="integration">
        <div className="wrap integration-grid" data-reveal>
          <a className="divera-link" href="https://www.divera247.com/" aria-label="Zur Website von DIVERA 24/7"><img className="divera-logo" src={`${import.meta.env.BASE_URL}images/diveraLOGO.png`} alt="DIVERA" width={849} height={345} loading="lazy" decoding="async" /></a>
          <div><p className="eyebrow">Aktueller Stand</p><h2>Alarmierung über DIVERA</h2><p>SSDcontrol löst die Alarmierung des vorgesehenen Teams über DIVERA aus.</p></div>
          <div className="integration-next"><p className="eyebrow">Ausblick</p><strong>Eigene Alarmierung in Entwicklung</strong></div>
        </div>
      </section>
      <section className="section management" id="verwaltung">
        <div className="wrap">
          <div className="management-intro" data-reveal><p className="eyebrow"><span /> Verwaltung im Schulalltag</p><h2>Was zwischen den Einsätzen zählt.</h2><p>Wer ist qualifiziert? Was fehlt im Schrank? SSDcontrol hält die Informationen für den Schulalltag bereit.</p></div>
          <div className="feature-grid">{features.map(({ icon: Icon, title, text }, index) => <article className={'feature feature-' + index} data-reveal key={title}><div className="feature-copy"><Icon size={23} /><h3>{title}</h3><p>{text}</p></div><FeatureView index={index} /></article>)}</div>
        </div>
      </section>
      <section className="section procurement" id="traeger" aria-labelledby="procurement-title">
        <div className="wrap procurement-grid">
          <div>
            <p className="eyebrow"><span /> Für Schulträger und öffentliche Einrichtungen</p>
            <h2 id="procurement-title">Hosting in Frankfurt am Main.</h2>
            <p>SSDcontrol wird auf gemieteten Servern in Frankfurt am Main, Deutschland, betrieben. Fragen Sie mit Ihrem Angebot die Angaben und Unterlagen an, die Ihre Datenschutzbeauftragten, IT oder Vergabestelle für die Freigabe benötigen.</p>
            <a className="button primary" href="#anfrage">Angebot anfragen</a>
          </div>
          <dl className="procurement-topics" data-reveal>
            <div><Server size={22} aria-hidden="true" /><dt>Serverstandort und Betrieb</dt><dd>Die SSDcontrol-Server stehen in Frankfurt am Main. Angaben zu Datensicherungen, beteiligten Dienstleistern und der Datenverarbeitung bei der Alarmierung über DIVERA können Sie für Ihre Prüfung gesondert anfragen.</dd></div>
            <div><ShieldCheck size={22} aria-hidden="true" /><dt>Datenschutz und Auftragsverarbeitung</dt><dd>Fragen Sie für Ihre DSGVO-Prüfung nach dem Auftragsverarbeitungsvertrag (AVV), den Angaben zur Verarbeitung von Einsatzdaten sowie zu Löschfristen und Zugriffsrechten. <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=de">DSGVO</a></dd></div>
            <div><ClipboardList size={22} aria-hidden="true" /><dt>IT-Sicherheit und Datenübergabe</dt><dd>Für die IT-Freigabe können Sie Angaben zu den technischen und organisatorischen Maßnahmen (TOM), zur Protokollierung, Datensicherung und Wiederherstellung sowie zum Datenexport bei Vertragsende anfragen.</dd></div>
            <div><School size={22} aria-hidden="true" /><dt>Barrierefreiheit und Vergabe</dt><dd>Teilen Sie uns mit, welche Leistungsbeschreibung, Vertragsunterlagen und Nachweise zur digitalen Barrierefreiheit Sie für Ihre Beschaffung benötigen. <a href="https://handreichungen.bfit-bund.de/leitfaden-vergabeprozess/docs/leitfaden-zum-vergabeprozess.pdf">Leitfaden der BFIT-Bund</a></dd></div>
          </dl>
        </div>
      </section>
      <Faq />
      <Inquiry />
    </main>
    <footer><div className="wrap footer-inner"><Brand /><p>Software für Schulsanitätsdienste</p><div className="legal-links"><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutzerklärung</a><button type="button" ref={cookieButton} className="cookie-settings-link" onClick={() => setCookieSettings(true)}>Cookie-Einstellungen</button></div><a href="#start">Nach oben</a></div></footer>
    <CookieBanner settingsRequested={cookieSettings} onClose={() => {
      if (cookieSettings) cookieButton.current?.focus()
      setCookieSettings(false)
    }} />
  </>
}

export function pagePath(pathname: string) {
  return pathname.replace(/index\.html$/, '').replace(/\/$/, '')
}

export function Site({ pathname }: { pathname: string }) {
  const page = pagePath(pathname)
  if (page === '/impressum' || page === '/datenschutz') {
    return <LegalPage privacy={page === '/datenschutz'} />
  }
  return <App />
}
