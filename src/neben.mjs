const phone = '<a class="btn" href="tel:+4948349628962">04834 9628962 anrufen</a>'
const route = '<a href="https://www.google.com/maps/search/?api=1&amp;query=Segelt%C3%B6rn+1%2C+25761+B%C3%BCsum" rel="noreferrer">In Google Maps öffnen ↗</a>'
const station = 'Nordseering Büsum<br>Segeltörn 1<br>25761 Büsum'
const live = (name, label) => `<a href="https://www.nordseering.de/${name ? name + '.php' : ''}" rel="noreferrer">${label} ↗</a>`
const photo = (id, w, h) => `<img class="photo" src="media/${id}.webp" srcset="media/${id}-klein.webp 760w, media/${id}.webp ${w}w" sizes="(max-width: 1280px) 100vw, 1280px" width="${w}" height="${h}" alt="" loading="lazy">`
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
    ${actions(live('aktuell','Hinweise zum Fahrbetrieb'),'besuch.html','Öffnungszeiten und Anfahrt')}
    ${photo(39,1600,963)}`
  ],
  besuch: [
    'Euer Besuch in Büsum',
    'Anfahrt, Öffnungszeiten und Check-in an der Outdoor-Kartbahn am Büsumer Hafen. So viel Zeit braucht ihr vor dem Start.',
    `<div class="cards">
      ${card('Öffnungszeiten','Ab 1. April 2027 könnt ihr wieder fahren und online buchen. Prüft die Zeiten für euren Besuchstag.',live('oeffis','Öffnungszeiten prüfen'))}
      ${card('Anfahrt','Segeltörn 1, 25761 Büsum. Nehmt die A23 bis Heide-West und die B203 Richtung Büsum. Fahrt dann zum Hafen.',route)}
      ${card('Ankunft','Bei der Einzelfahrt bitte 20 Minuten vorher eingecheckt sein. Für ein Gruppenrennen kommt 30 Minuten vor dem Start.','<a href="registrierung.html">Vorab registrieren ↗</a>')}
    </div>
    <details><summary>Was gehört ins Gepäck?</summary><p>Festes Schuhwerk, eure Bestätigung und eine vorhandene Kundenkarte. Beim Leihhelm braucht ihr eine Sturmhaube. Ihr könnt auch einen eigenen Integralhelm mitbringen.</p></details>
    <details><summary>Können wir spontan vorbeikommen?</summary><p>Eine reservierte Bahn oder das Wetter können euren Besuch beeinflussen. Ruft vor der Abfahrt unter <a href="tel:+4948349628962">04834 9628962</a> an.</p></details>
    ${actions('<a class="btn" href="preise.html">Fahrten vergleichen</a>','buchen.html','Fahrt auswählen')}`
  ],
  bistro: [
    'Bistro an der Bahn',
    'Rennen am Nordseering vom Bistro aus verfolgen und den Aufenthalt für Fahrer und Zuschauer gemeinsam planen.',
    `<p class="lead">Durch das Panoramafenster verfolgt ihr das Rennen. Auf den Bildschirmen seht ihr die Rundenzeiten und Platzierungen.</p>
    <p>Plant zunächst mit Getränken. Bitte bringt keine eigenen Speisen oder Getränke mit. Fragt bei Gruppen vorab nach Plätzen und Verpflegung für euren Termin.</p>
    ${actions(phone,'events.html#eventplaner','Bistro für euer Event anfragen')}
    ${photo(3,1280,766)}`
  ],
  datenschutz: [
    'Datenschutz',
    'Informationen zu Hosting, Angebotsauswahl, Eventplanung und der Verbindung zu RC-Timing auf dieser Seite.',
    `<h2>Beim Aufruf</h2>
    <p>Die öffentliche Seite liegt auf GitHub Pages. GitHub protokolliert IP-Adressen zu Sicherheitszwecken. Weitere Informationen findet ihr in den <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection" rel="noreferrer">Hinweisen zu GitHub Pages</a> und der <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noreferrer">Datenschutzerklärung von GitHub</a>.</p>
    <h2>Auswahl und Eventplanung</h2>
    <p>Der Browser verarbeitet eure Angaben für Filter, Vergleich und Preisberechnung. Auswahl und Gruppengröße können in der Seitenadresse stehen und beim Aufruf an den Hostinganbieter übermittelt werden. Der Eventplaner erstellt einen Text, den ihr selbst kopieren könnt. Er verschickt keine Nachricht.</p>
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
    <p>Telefon <a href="tel:+4948349628962">04834 9628962</a></p>
    <p>${live('impressum','Vollständige Anbieterangaben auf nordseering.de')}</p>
    <p><a href="https://github.com/Marvin2702/nordseering-website" rel="noreferrer">Website-Projekt auf GitHub ↗</a></p>`
  ],
  jobs: [
    'Jobs am Nordseering',
    'Beim Team der Kartbahn in Büsum nach aktuellen Einsatzmöglichkeiten und dem Bewerbungsweg fragen.',
    `<p class="lead">Ihr möchtet an der Bahn arbeiten? Ruft uns an und fragt, ob wir für euren Zeitraum Verstärkung suchen.</p>
    <p>Erzählt uns, ab wann und an welchen Tagen ihr Zeit habt. Dann könnt ihr direkt klären, wie ihr euch bewerbt.</p>
    ${actions(phone,'kontakt.html','Anschrift und Kontakt')}`
  ],
  kartbahn: [
    'Die Kartbahn am Nordseedeich',
    '700 Meter unter freiem Himmel am Büsumer Hafen. Wählt eine Einzelfahrt oder ein Gruppenrennen mit Zeitnahme.',
    `<p class="lead">Eine Runde über den Nordseering führt euch 700 Meter durch das Büsumer Hafengebiet direkt am Deich.</p>
    <p>Fahrt zum Kennenlernen einen einzelnen Lauf oder messt euch im Gruppenrennen mit Zeitnahme. Beim Top Race zählen Training, Qualifikation und Rennen zur Rundenzahl.</p>
    ${actions('<a class="btn" href="preise.html">Fahrten und Preise</a>','events.html','Firmenevent planen')}
    ${photo(11,1280,505)}`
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
    <p>Schriftlich erreicht ihr die Bahn über den Webkontakt unten rechts auf der ${live('','Website des Nordseerings')}.</p>`
  ]
}
