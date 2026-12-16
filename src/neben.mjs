import {ort,route,anrufen as phone,photo,zeiten,profil,vorab,tel,adresse} from './standort.mjs'
const station=`${ort.name}<br>${ort.haus}<br>${ort.plz} ${ort.stadt}`
const domain=process.argv.includes('--release')
const card = (title, text, action) => `<article class="panel"><h2>${title}</h2><p>${text}</p>${action}</article>`
const actions = (first, href, text) => `<div class="actions">${first}<a class="btn alt" href="${href}">${text} ↗</a></div>`

export const neben = {
  agb: [
    'Buchungsbedingungen',
    'So bereitet ihr eure Kartfahrt in Büsum vor. Hinweise zu Startzeiten, Preis, Ausrüstung und Änderungen eurer Buchung.',
    `<p class="lead">Hier findet ihr die wichtigsten Hinweise zur Vorbereitung. Die vollständigen AGB für die kommende Saison stehen hier noch nicht zur Verfügung.</p>
    <div class="two">
      <section class="panel"><h2>Vor der Buchung</h2>
      <p>Die Preisberechnung dient zur Orientierung. Prüft vor dem Abschluss den Gesamtpreis mit Extras, die Höhe einer möglichen Anzahlung und wann der Restbetrag fällig ist.</p>
      <p>Ein Wunschtermin, eine Eventanfrage oder die Fahrerregistrierung reservieren keinen Platz. Prüft in eurer Buchungsbestätigung den Termin, das Paket und die Zahl der Fahrer.</p>
      <a href="preise.html">Fahrten und Preise vergleichen ↗</a></section>
      <section class="panel"><h2>Am Fahrtag</h2>
      <p>Bei einer Einzelfahrt mit fester Startzeit müsst ihr 20 Minuten vorher eingecheckt sein. Für ein Gruppenrennen kommt bitte 30 Minuten vor dem Start.</p>
      <p>Bringt eure Bestätigung und eine vorhandene Kundenkarte mit. Tragt festes Schuhwerk und eng anliegende Kleidung. Für einen Leihhelm braucht ihr eine Sturmhaube. Ihr könnt eure eigene mitbringen oder bei Bedarf direkt vor Ort eine für {haube} kaufen.</p>
      <a href="besuch.html">Anfahrt und Öffnungszeiten ↗</a></section>
    </div>
    <h2>Termin ändern oder absagen</h2>
    <p>Gebt uns möglichst früh Bescheid, wenn sich Termin oder Fahrerzahl ändern. Haltet die Buchungsbestätigung bereit. Welche Fristen und Kosten für euren Termin gelten, klärt ihr mit uns unter ${tel}.</p>
    ${actions(phone,'kontakt.html','Zum Kontakt')}`
  ],
  aktuelles: [
    'Aktuelles',
    'Saisonstart, Onlinebuchung und Hinweise für euren nächsten Besuch auf der Kartbahn in Büsum.',
    `<p class="lead">Am <strong>1. April 2027</strong> starten der Fahrbetrieb und die Onlinebuchung.</p>
    <p>Schaut vor der Anreise nach den Öffnungszeiten. Auch während des regulären Betriebs kann die Bahn für eine Gruppe reserviert sein.</p>
    <p>Ihr plant ein Rennen als Gruppe? Rechnet mit 30 Minuten Vorlauf für den Check-in und die Einweisung. Vergleicht vorab die <a href="preise.html?typ=rennen">Rennpakete</a>.</p>
    ${actions(phone,'besuch.html','Öffnungszeiten und Anfahrt')}
    ${photo(39)}`
  ],
  besuch: [
    'Öffnungszeiten &amp; Anfahrt',
    'Saison ab 1. April 2027, Öffnungszeiten nach Wochentag und Anfahrt zum Nordseering am Hafen in Büsum.',
    `<p class="lead">${profil}</p>
    <div class="two besuch">
      <section class="panel"><h2>Die Saison 2027</h2>
      ${zeiten}
      <p>Fahrbetrieb und Onlinebuchung starten am 1. April. Der letzte Saisontag steht noch nicht fest.</p>
      <p>Die Bahn kann für Gruppen reserviert sein. Fragt bei uns nach, bevor ihr spontan vorbeikommt.</p>
      <a href="tel:${ort.telefon}">Freie Fahrzeiten erfragen · ${ort.anzeige}</a></section>
      <section class="panel"><h2>So findet ihr uns</h2>
      <p><strong>${adresse}</strong></p><p>Nehmt auf der A23 die Abfahrt Heide-West, folgt der B 203 nach Büsum und fahrt in Richtung Hafen. Ihr könnt direkt an der Strecke parken.</p>
      <p>${route}</p>
      <a href="kartbahn.html">Die 700-Meter-Strecke ansehen ↗</a></section>
    </div>
    ${vorab}
    <details><summary>Was gehört ins Gepäck?</summary><p>Festes Schuhwerk, eure Bestätigung und eine vorhandene Kundenkarte. Beim Leihhelm braucht ihr eine Sturmhaube. Ihr könnt eure eigene mitbringen oder bei Bedarf direkt vor Ort eine für {haube} kaufen. Ihr könnt auch einen eigenen Integralhelm mitbringen.</p></details>
    <details><summary>Was tun bei schlechtem Wetter?</summary><p>Gruppenrennen finden auch bei Regen statt. Fragt bei möglicher Streckensperrung vor der Abfahrt unter ${tel} nach.</p></details>
    ${actions('<a class="btn" href="preise.html">Fahrten vergleichen</a>','buchen.html','Fahrt auswählen')}`
  ],
  bistro: [
    'Bistro an der Bahn',
    'Rennen am Nordseering vom Bistro aus verfolgen und den Aufenthalt für Fahrer und Zuschauer gemeinsam planen.',
    `<p class="lead">Durch das Panoramafenster verfolgt ihr das Rennen. Auf den Bildschirmen seht ihr die Rundenzeiten und Platzierungen.</p>
    <p>Plant zunächst mit Getränken. Bitte bringt keine eigenen Speisen oder Getränke mit. Fragt bei Gruppen vorab nach Plätzen und Verpflegung für euren Termin.</p>
    ${actions(phone,'events.html#eventplaner','Bistro für euer Event anfragen')}
    ${photo(3)}`
  ],
  datenschutz: [
    'Datenschutz',
    'Welche Daten verarbeitet der Browser bei der Fahrtauswahl? Wann werden Verbindungen zu RC-Timing und Regiondo hergestellt?',
    `<p class="lead">Bei Fragen zu euren Daten erreicht ihr den Nordseering Büsum unter ${tel} oder per Post an ${adresse}.</p>
    <h2>Fahrerregistrierung bei RC-Timing</h2>
    <p>Beim Öffnen der Registrierungsseite lädt das externe Formular von RC-Timing automatisch. Schon beim Laden erhält RC-Timing eure IP-Adresse und Browserdaten und kann Cookies setzen.</p>
    <p>Ihr gebt eure persönlichen Angaben direkt in das Formular von RC-Timing ein. RC-Timing verarbeitet sie dort. Unsere Website liest die Identitätsdaten aus dem Formular nicht aus und speichert sie auch nicht.</p>
    <h2>Angebotsansicht bei Regiondo</h2>
    <p>Sobald der Terminbereich der Buchungsseite in eurem Browser sichtbar wird, lädt die Angebotsansicht von Regiondo automatisch. Dabei erhält Regiondo eure IP-Adresse und Browserdaten und kann Cookies setzen.</p>
    <p>Aus eurer Auswahl übertragen wir nur die Produktkennung. Wunschdatum, Uhrzeit, Extras sowie die Anzahl der Fahrer und Karts übermitteln wir dabei nicht an Regiondo.</p>
    <h2>Fahrtauswahl und Wunschtermin</h2>
    <p>Filter, Vergleich und Preisberechnung laufen im Browser. Eure Auswahl und die Gruppengröße können in der Seitenadresse stehen und beim Aufruf an den Hostinganbieter übermittelt werden.</p>
    <p>Wunschdatum und Uhrzeit für euren Anruf bleiben im Browser. Die Seite übermittelt sie nicht automatisch an die Bahn, RC-Timing oder Regiondo. Der Eventplaner erstellt einen Text zum Kopieren. Ihr entscheidet selbst, ob und wie ihr ihn weitergebt.</p>
    <p>Beim Wechsel zur Registrierung kann dieser Tab Paket, Fahrerzahl, Extras und Wunschtermin zwischenspeichern. Bei der Rückkehr zur Buchung werden die Angaben aus dem Tab-Speicher entfernt und nur innerhalb einer Stunde übernommen. Namen oder Geburtsdaten gehören nicht dazu.</p>
    <p>Beim Sprachwechsel merkt sich der aktuelle Browser-Tab eure Auswahl, etwa verglichene Fahrten, Extras oder Angaben im Eventplaner. Die nächste Seite liest diese Angaben aus, entfernt sie aus dem Tab-Speicher und übernimmt sie nur innerhalb von 60 Sekunden.</p>
    <h2>Aufruf der Website</h2>
    ${domain?'<p>Beim Seitenaufruf erhält der Webserver eure IP-Adresse und Browserdaten.</p>':'<p>Die öffentliche Seite liegt auf GitHub Pages. GitHub protokolliert IP-Adressen zu Sicherheitszwecken. Weitere Informationen findet ihr in den <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection" rel="noreferrer">Hinweisen zu GitHub Pages</a> und der <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noreferrer">Datenschutzerklärung von GitHub</a>.</p>'}
    <p>Wenn ihr den Kartenlink öffnet, verbindet sich euer Browser mit Google Maps. Angaben zur Kartbahn findet ihr im <a href="impressum.html">Impressum</a>.</p>`
  ],
  eisbar: [
    'Eisbar',
    'Informationen zum aktuellen Angebot der Eisbar und zum Bistro an der Kartbahn in Büsum.',
    `<p class="lead">Fragt vor Ort, ob die Eisbar am Besuchstag geöffnet ist und welche Sorten es gibt.</p>
    ${actions('<a class="btn" href="bistro.html">Zum Bistro</a>','besuch.html','Besuch planen')}`
  ],
  gutscheine: [
    'Gutscheine',
    'Eine Kartfahrt mit festem Termin verschenken oder die Einlösung eines vorhandenen Gutscheins vorab klären.',
    `<p class="lead">Zum Verschenken plant bitte mit einem festen Termin. Stimmt den Tag vor dem Kauf mit der beschenkten Person ab.</p>
    <h2>Schon einen Gutschein?</h2>
    <p>Beim Onlineangebot für die 9-PS-Einzelfahrt könnt ihr keinen Gutschein einlösen. Ruft vor der Buchung an und klärt, für welche Fahrt ihr euren Gutschein nutzen könnt.</p>
    ${actions(phone,'preise.html','Fahrten vergleichen')}`
  ],
  impressum: [
    'Impressum',
    'Geschäftsführung, Geschäftsanschrift und Telefonnummer des Nordseerings Büsum.',
    `<div class="two">
      <section class="panel"><h2>Kartbahn</h2>
      <p>${station}<br>Deutschland</p>
      <p>Geschäftsführung<br><strong>Jörg Martin</strong></p></section>
      <section class="panel"><h2>Kontakt</h2>
      <p>Telefon ${tel}</p>
      <p>Schriftliche Anfragen richtet ihr bitte an die angegebene Geschäftsanschrift.</p>
      <a href="kontakt.html">Kontakt zur Kartbahn ↗</a></section>
    </div>
    <p><a href="datenschutz.html">Datenschutz</a> · <a href="agb.html">Buchungsbedingungen</a></p>`
  ],
  jobs: [
    'Jobs am Nordseering',
    'Beim Team der Kartbahn in Büsum nach aktuellen Einsatzmöglichkeiten und dem Bewerbungsweg fragen.',
    `<p class="lead">Ihr möchtet an der Bahn arbeiten? Ruft uns an und fragt, ob wir für euren Zeitraum Verstärkung suchen.</p>
    <p>Erzählt uns, ab wann und an welchen Tagen ihr Zeit habt. Dann könnt ihr direkt klären, wie ihr euch bewerbt.</p>
    ${actions(phone,'kontakt.html','Anschrift und Kontakt')}`
  ],
  kartbahn: [
    'Die Kartbahn direkt an der Nordsee',
    '700 Meter unter freiem Himmel am Büsumer Hafen. Wählt eine Einzelfahrt oder ein Gruppenrennen mit Zeitnahme.',
    `<p class="lead">Seit 1998 dreht ihr im Büsumer Hafengebiet eure Runden. Jede Runde ist 700 Meter lang.</p>
    <p>Unser 9-PS-Kart RiMO Alpha 2 trägt das GS-Zeichen des TÜV Rheinland. Ihr könnt es ab 16 Jahren und mindestens 160 cm Körpergröße fahren.</p>
    <p>Fahrt zum Kennenlernen einen einzelnen Lauf oder messt euch im Gruppenrennen mit Zeitnahme. Beim Top Race zählen Training, Qualifikation und Rennen zur Rundenzahl.</p>
    ${actions('<a class="btn" href="preise.html">Fahrten und Preise</a>','events.html','Firmenevent planen')}
    ${photo(11)}`
  ],
  kindergeburtstag: [
    'Kindergeburtstag',
    'Hinweise zum Geburtstagspaket und zu einzelnen Fahrten für Kinder im Junior- oder Twin-Kart.',
    `<p class="lead">Das Geburtstagspaket ist derzeit nicht verfügbar.</p>
    <p>Für einzelne Fahrten im Junior- oder Twin-Kart sind Alter und Größe entscheidend. Haltet beides für den Anruf bereit und fragt, wie viele passende Karts am Wunschtag frei sind.</p>
    ${actions(phone,'familie.html','Kinderkarts vergleichen')}`
  ],
  kontakt: [
    'Kontakt',
    'Nordseering Büsum am Hafen telefonisch erreichen, die Anfahrt planen oder eine Gruppenanfrage vorbereiten.',
    `<div class="cards">
      ${card('Kartbahn anrufen','Gebt für eine Fahrt den gewünschten Tag, die Uhrzeit und die Fahrerzahl an. Für Kinder helfen Alter und Körpergröße.',phone)}
      ${card('Anschrift',station,route)}
      ${card('Firmenevent','Plant Fahrer und Gäste getrennt und nennt eure Wünsche für Rennen und Bistro.','<a href="events.html#eventplaner">Anfrage vorbereiten ↗</a>')}
    </div>
    <h2>Ihr habt schon gebucht?</h2>
    <p>Haltet eure Bestätigung bereit und nennt uns am Telefon den gebuchten Tag, die Startzeit und das Paket. Für schriftliche Anfragen nutzt bitte die Postanschrift der Kartbahn.</p>
    <p><a href="besuch.html">Öffnungszeiten und Anfahrt ↗</a> · <a href="agb.html">Hinweise zur Buchung ↗</a></p>`
  ]
}
