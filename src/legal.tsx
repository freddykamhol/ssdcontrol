const contact = 'info@katechnologies.de'

function Operator() {
  return <address>
    <strong>Karam Azmy Media</strong><br />
    Inhaber Freddy Karam Azmy<br />
    Neue Straße 3<br />
    37603 Holzminden, Deutschland
    <p>Telefon <a href="tel:+4915568126206">0155 68126206</a><br />
    E-Mail <a href={`mailto:${contact}`}>{contact}</a></p>
  </address>
}

function Privacy() {
  return <>
    <h2>Verantwortlicher</h2>
    <Operator />
    <h2>Bereitstellung der Website</h2>
    <p>Beim Aufruf verarbeitet der Webserver die übermittelten Verbindungsdaten, insbesondere die IP-Adresse, den Zeitpunkt und die aufgerufene Ressource. Das dient der Bereitstellung, der Fehlersuche und der Sicherheit der Website. Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren und zuverlässigen Betrieb gemäß Art. 6 Abs. 1 lit. f DSGVO. Soweit technische Zugriffsdaten in Serverprotokollen gespeichert werden, erfolgt dies nur für die Dauer, die für diese Zwecke erforderlich ist.</p>
    <h2 id="anfragen">Angebotsanfragen und Kontakt</h2>
    <p>Über das Anfrageformular verarbeiten wir Ihre Einrichtung, Ihren Namen, Ihre dienstliche E-Mail-Adresse und gegebenenfalls Ihre Nachricht. Die Angaben dienen dazu, Ihre Anfrage zu bearbeiten und ein Angebot vorzubereiten. Einrichtung, Name und dienstliche E-Mail-Adresse sind für eine Anfrage über das Formular erforderlich. Das Formular prüft beim Absenden, ob Sie den Datenschutzhinweis zur Kenntnis genommen haben. Bitte senden Sie keine Einsatz- oder Patientendaten.</p>
    <p>Das Formular übermittelt Ihre Angaben an unseren Webserver. Der Server versendet die Anfrage per SMTP an das zuständige Postfach. Der Hostinganbieter und der jeweils eingesetzte SMTP- beziehungsweise E-Mail-Anbieter können die Daten für die technische Bereitstellung oder den Versand verarbeiten. Das Postfach speichert die Nachricht zur Bearbeitung. Die Website speichert Anfragen nicht zusätzlich in einer eigenen Datenbank.</p>
    <p>Bei Anfragen zur Anbahnung eines Vertrags mit Ihnen ist Art. 6 Abs. 1 lit. b DSGVO die Rechtsgrundlage. Wenn Sie für eine Einrichtung schreiben oder uns zu einem anderen Thema kontaktieren, beruht die Verarbeitung auf unserem berechtigten Interesse an der Bearbeitung Ihrer Nachricht nach Art. 6 Abs. 1 lit. f DSGVO. Wir löschen Anfragen nach Abschluss der Bearbeitung, sobald keine gesetzlichen Aufbewahrungspflichten oder berechtigten Gründe für eine weitere Aufbewahrung bestehen.</p>
    <h2 id="cookies">Schriften, Cookies und externe Links</h2>
    <p>Diese Produktwebsite nutzt lokal bereitgestellte Schriftdateien und setzt selbst keine Cookies, Analysewerkzeuge oder Dienste zur Besucherprofilbildung ein. Ihre Auswahl im Cookie-Banner wird lokal im Browser (Local Storage) gespeichert. Über „Cookie-Einstellungen“ auf der Startseite können Sie die Auswahl jederzeit ändern. Wenn künftig optionale Dienste hinzukommen, fragen wir dafür erneut nach Ihrer Auswahl. Externe Links, etwa zu DIVERA, führen beim Anklicken zum jeweiligen Anbieter. Dort gelten dessen Datenschutzinformationen.</p>
    <h2>Ihre Rechte</h2>
    <p>Nach Maßgabe der DSGVO können Sie Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen (Art. 15 bis 20 DSGVO). Gegen eine auf Art. 6 Abs. 1 lit. f DSGVO gestützte Verarbeitung können Sie unter den Voraussetzungen von Art. 21 DSGVO Widerspruch einlegen. Für die Ausübung Ihrer Rechte schreiben Sie an <a href={`mailto:${contact}`}>{contact}</a>.</p>
    <p>Sie haben außerdem das Recht auf Beschwerde bei einer Datenschutzaufsichtsbehörde (Art. 77 DSGVO), beispielsweise beim <a href="https://www.lfd.niedersachsen.de/">Landesbeauftragten für den Datenschutz Niedersachsen</a>.</p>
  </>
}

export function LegalPage({ privacy }: { privacy: boolean }) {
  const title = privacy ? 'Datenschutzerklärung' : 'Impressum'

  return <>
    <main className="wrap legal-page">
      <a className="secondary" href="/">Zur SSDcontrol-Startseite</a>
      <h1>{title}</h1>
      {privacy ? <Privacy /> : <>
        <h2>Angaben gemäß § 5 DDG</h2>
        <Operator />
        <h2>Inhaltlich verantwortlich</h2>
        <p>Freddy Karam Azmy, Neue Straße 3, 37603 Holzminden</p>
        <h2>Verbraucherstreitbeilegung</h2>
        <p>Eine Teilnahme an einer Verbraucherschlichtung ist weder verpflichtend noch vorgesehen.</p>
      </>}
    </main>
    <footer><div className="wrap legal-links"><a href="/">SSDcontrol</a><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutzerklärung</a></div></footer>
  </>
}
