import {ort,route,anrufen as phone,photo,zeiten,profil,vorab,tel,adresse} from './standort.mjs'
const station=`${ort.name}<br>${ort.haus}<br>${ort.plz} ${ort.stadt}`
const domain=process.argv.includes('--release')
const live = (name, label) => `<a href="https://www.nordseering.de/${name ? name + '.php' : ''}" rel="noreferrer">${label} ↗</a>`
const card = (title, text, action) => `<article class="panel"><h2>${title}</h2><p>${text}</p>${action}</article>`
const actions = (first, href, text) => `<div class="actions">${first}<a class="btn alt" href="${href}">${text} ↗</a></div>`

export const neben = {
  agb: [
    'Buchungsbedingungen',
    'Die Geschäftsbedingungen für eure Buchung beim Nordseering Büsum und Hilfe bei Fragen zu eurem Termin.',
    `<p class="lead">Prüft vor dem Abschluss die Bedingungen für euer Angebot, insbesondere für Zahlung, Umbuchung und Stornierung.</p>
    <p>${live('agb','Allgemeine Geschäftsbedingungen des Nordseerings')}</p>
    <p>Fragen zu einem bestehenden Termin? Haltet eure Buchungsbestätigung für den Anruf bereit.</p>
    ${actions(phone,'kontakt.html','Zum Kontakt')}`
  ],
  aktuelles: [
    'Aktuelles',
    'Saisonstart, Onlinebuchung und Hinweise für euren nächsten Besuch auf der Kartbahn in Büsum.',
    `<p class="lead">Am <strong>1. April 2027</strong> starten der Fahrbetrieb und die Onlinebuchung.</p>
    <p>Schaut vor der Anreise nach den Öffnungszeiten. Auch während des regulären Betriebs kann die Bahn für eine Gruppe reserviert sein.</p>
    ${actions(domain?phone:live('aktuell','Hinweise zum Fahrbetrieb'),'besuch.html','Öffnungszeiten und Anfahrt')}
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
    <details><summary>Was gehört ins Gepäck?</summary><p>Festes Schuhwerk, eure Bestätigung und eine vorhandene Kundenkarte. Beim Leihhelm braucht ihr eine Sturmhaube. Ihr könnt auch einen eigenen Integralhelm mitbringen.</p></details>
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
    'Informationen zu Hosting, Angebotsauswahl, Eventplanung und der Verbindung zu RC-Timing auf dieser Seite.',
    `<h2>Beim Aufruf</h2>
    ${domain?'<p>Beim Seitenaufruf erhält der Webserver eure IP-Adresse und Browserdaten.</p>':'<p>Die öffentliche Seite liegt auf GitHub Pages. GitHub protokolliert IP-Adressen zu Sicherheitszwecken. Weitere Informationen findet ihr in den <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection" rel="noreferrer">Hinweisen zu GitHub Pages</a> und der <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noreferrer">Datenschutzerklärung von GitHub</a>.</p>'}
    <h2>Auswahl und Eventplanung</h2>
    <p>Der Browser verarbeitet eure Angaben für Filter, Vergleich und Preisberechnung. Auswahl und Gruppengröße können in der Seitenadresse stehen und beim Aufruf an den Hostinganbieter übermittelt werden. Der Eventplaner erstellt einen Text, den ihr selbst kopieren könnt. Er verschickt keine Nachricht.</p>
    <p>Beim Sprachwechsel merkt sich der aktuelle Browser-Tab eure Auswahl, etwa verglichene Fahrten, Extras oder Angaben im Eventplaner. Die nächste Seite liest diese Angaben aus, entfernt sie aus dem Tab-Speicher und übernimmt sie nur innerhalb von 60 Sekunden.</p>
    <h2>Registrierung und externe Seiten</h2>
    <p>Erst wenn ihr RC-Timing ladet oder den Direktlink öffnet, verbindet sich euer Browser mit dem Anbieter. Dieser erhält unter anderem eure IP-Adresse und Browserdaten und kann Cookies setzen. Die eingebettete Ansicht erlaubt keine Eingaben.</p>
    <p>Externe Links führen zum jeweiligen Anbieter. Für die bestehende Website findet ihr hier die ${live('datenschutz','Datenschutzhinweise des Nordseerings')}.</p>`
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
    'Anschrift, Telefon und Anbieterangaben des Nordseerings in Büsum.',
    `<p class="lead">${station}</p>
    <p>Telefon ${tel}</p>
    <p>${live('impressum','Vollständige Anbieterangaben auf nordseering.de')}</p>
    ${domain?'':'<p><a href="https://github.com/Marvin2702/nordseering-website" rel="noreferrer">Website-Projekt auf GitHub ↗</a></p>'}`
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
    ${domain?'':'<p>Schriftlich erreicht ihr die Bahn über den Webkontakt unten rechts auf der '+live('','Website des Nordseerings')+'.</p>'}`
  ]
}
