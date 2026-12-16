export function registrierung(t,copy,tel){
  const url='https://registration.rc-timing.ch/887c158e-f7d8-11e9-8f0b-362b9e155667/de'
  return `<p class="lead">${copy.vorab}</p>
  <div class="anmeldung">
    <div id="rc-view"><iframe title="${copy.anmelden} · RC-Timing" lang="de" src="${url}" sandbox="allow-forms allow-scripts allow-same-origin" referrerpolicy="no-referrer" loading="eager"></iframe></div>
    <aside class="panel">
      <h2>${copy.mitbringen}</h2>
      <p>${copy.kundenkarte}</p>
      <p>${copy.rcFragen} ${tel}.</p>
      <p class="note">${t(
        'Eure Angaben werden direkt an RC-Timing übermittelt.',
        'Your details go directly to RC-Timing.',
        'Dine oplysninger går direkte til RC-Timing.'
      )} <a href="datenschutz.html">${copy.datenschutz}</a></p>
      <p>${t('Probleme beim Laden?','Form not loading?','Vises formularen ikke?')} <a id="rc-link" href="${url}" rel="noreferrer">${copy.rcLink}</a></p>
      <a id="zur-buchung" class="btn alt" href="buchen.html">${copy.zurAuswahl} ↗</a>
    </aside>
  </div>`
}

export function termin(t,ort,copy,datum){
  return `<section id="anbieter" hidden aria-labelledby="termin-titel">
  <h2 id="termin-titel" tabindex="-1">${t('Termin anfragen','Enquire about a date','Spørg om en tid')}</h2>
  <div class="termin-kopf"><p id="termin-auswahl"></p><a href="#paketwahl">${t('Auswahl ändern','Change selection','Ret valget')} ↑</a></div>
  <section class="panel modul" aria-labelledby="buchung-titel">
    <div class="termin-aktion">
      <div>
        <h3 id="buchung-titel">${t('Saisonstart am ','Season starts on ','Sæsonstart den ')}${datum}</h3>
        <p id="buchung-info">${t('Ruft uns mit eurem Wunschtag und der Fahrerzahl an. Wir finden gemeinsam eine passende Startzeit.','Tell us your preferred date and the number of drivers when you call. We’ll find a start time with you.','Fortæl os, hvilken dag I ønsker, og hvor mange I er. Så finder vi en starttid sammen.')}</p>
      </div>
      <a class="btn" id="termin-anrufen" href="tel:${ort.telefon}">${t('Anrufen','Call us','Ring til os')} · ${ort.anzeige}</a>
    </div>
    <p id="regiondo-status" role="status"></p>
    <div id="regiondo-view" hidden></div>
    <button id="regiondo-laden" type="button" class="alt" aria-controls="regiondo-view" aria-describedby="regiondo-daten" hidden></button>
    <details id="anruf">
      <summary>${t('Wunschtermin notieren (optional)','Note your preferred date and time (optional)','Notér ønsket dato og tidspunkt (valgfrit)')}</summary>
      <p id="termin-merkhilfe">${t(
        'Nur als Gedächtnisstütze für euer Telefonat. Datum und Uhrzeit bleiben in diesem Browser. Wir erhalten keine Anfrage und reservieren keinen Platz.',
        'This is a reminder for your call. The date and time stay in this browser. No request is sent to us and no place is reserved.',
        'Kun som huskeliste til opkaldet. Dato og tid bliver i denne browser. Vi modtager ingen forespørgsel, og der reserveres ingen plads.'
      )}</p>
      <div class="fields">
        <label>${t('Wunschtag','Preferred date','Ønsket dato')}<input type="date" id="wunschtag" min="${ort.start}" aria-describedby="termin-merkhilfe zeit-hinweis"></label>
        <label>${t('Wunschuhrzeit','Preferred time','Ønsket tid')}<input type="time" id="wunschzeit" aria-describedby="termin-merkhilfe zeit-hinweis"></label>
      </div>
      <p id="zeit-hinweis" role="status"></p>
    </details>
    <details id="regiondo-daten" class="note"><summary>${t('Angebotsdaten und Datenschutz','Offer details and privacy','Tilbud og databeskyttelse')}</summary>
      <p id="katalog-produkt" hidden></p>
      <p>${t(
        'Die Angebotsdaten laden automatisch, sobald der Terminbereich sichtbar ist. Regiondo erhält die Produktkennung, eure IP-Adresse und Browserdaten und kann Cookies setzen.',
        'The offer loads automatically when this section comes into view. Regiondo receives the product ID, your IP address and browser details and may set cookies.',
        'Tilbuddet indlæses automatisk, når dette afsnit er synligt. Regiondo modtager produktnummer, IP-adresse og browseroplysninger og kan gemme cookies.'
      )} <a href="datenschutz.html">${copy.datenschutz}</a></p>
    </details>
  </section>
  <p class="schritte"><span>${t('Jeder Fahrer registriert sich vor der Anreise. Die Registrierung reserviert keinen Platz.','Each driver must register before arrival. Registration does not reserve a place.','Hver kører skal registrere sig før ankomst. Registrering reserverer ikke en plads.')}</span> <a href="registrierung.html">${copy.vorAnreise} ↗</a></p>
</section>`
}
