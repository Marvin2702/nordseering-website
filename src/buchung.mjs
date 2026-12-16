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
        'Das Originalformular lädt automatisch. Eure Angaben gehen direkt an RC-Timing. Bitte nur echte Registrierungen absenden.',
        'The original form loads automatically. Your details go directly to RC-Timing. Only submit a real registration.',
        'Den originale formular indlæses automatisk. Dine oplysninger går direkte til RC-Timing. Indsend kun en reel registrering.'
      )} <a href="datenschutz.html">${copy.datenschutz}</a></p>
      <p>${t('Probleme beim Laden?','Form not loading?','Vises formularen ikke?')} <a id="rc-link" href="${url}" rel="noreferrer">${copy.rcLink}</a></p>
      <a id="zur-buchung" class="btn alt" href="buchen.html">${copy.zurAuswahl} ↗</a>
    </aside>
  </div>`
}

export function termin(t,ort,tel,copy){
  return `<section id="anbieter" hidden aria-labelledby="termin-titel">
  <h2 id="termin-titel" tabindex="-1">${t('Euer Wunschtermin','Your preferred date','Jeres ønskede dato')}</h2>
  <div class="termin-kopf"><p id="termin-auswahl"></p><a href="#paketwahl">${t('Auswahl ändern','Change selection','Ret valget')} ↑</a></div>
  <div class="two">
    <section class="panel modul" aria-labelledby="buchung-titel">
      <h3 id="buchung-titel">${t('Onlinebuchung','Online booking','Onlinebooking')}</h3>
      <p id="regiondo-status" role="status"></p>
      <div id="regiondo-view" hidden></div>
      <button id="regiondo-laden" type="button" class="alt" aria-controls="regiondo-view" aria-describedby="regiondo-daten" hidden>${t('Erneut versuchen','Try again','Prøv igen')}</button>
      <p id="buchung-info">${t(
        'Die neue Saison startet am 1. April 2027. Auf dieser Seite könnt ihr das Angebot ansehen. Reservierung und Zahlung sind noch nicht möglich.',
        'The new season starts on 1 April 2027. You can view the offer here. Reservations and payments are not yet available.',
        'Den nye sæson starter 1. april 2027. Her kan I se tilbuddet. Reservation og betaling er endnu ikke mulig.'
      )}</p>
      <a class="btn" href="tel:${ort.telefon}">${t('Termin erfragen','Ask about a time','Spørg om en tid')} · ${ort.anzeige}</a>
      <p class="note" id="regiondo-daten">${t(
        'Sobald dieser Bereich sichtbar ist, lädt das Angebot automatisch. Regiondo erhält die Produktkennung, eure IP-Adresse und Browserdaten und kann Cookies setzen.',
        'The offer loads automatically when this section comes into view. Regiondo receives the product ID, your IP address and browser details and may set cookies.',
        'Tilbuddet indlæses automatisk, når dette afsnit er synligt. Regiondo modtager produktnummer, IP-adresse og browseroplysninger og kan gemme cookies.'
      )} <a href="datenschutz.html">${copy.datenschutz}</a></p>
    </section>
    <section class="panel" id="anruf">
      <h3>${t('Für euren Anruf','For your call','Til jeres opkald')}</h3>
      <p id="termin-merkhilfe">${t('Merkt euch hier euren Wunschtermin für den Anruf. Die Angaben bleiben in eurem Browser und reservieren keinen Platz.','Keep your preferred time handy for your call. These details stay in your browser and do not reserve a place.','Notér jeres ønskede tidspunkt til opkaldet. Oplysningerne bliver i browseren og reserverer ingen pladser.')}</p>
      <div class="fields">
        <label>${t('Wunschtag','Preferred date','Ønsket dato')}<input type="date" id="wunschtag" min="${ort.start}" aria-describedby="termin-merkhilfe zeit-hinweis"></label>
        <label>${t('Wunschuhrzeit','Preferred time','Ønsket tid')}<input type="time" id="wunschzeit" aria-describedby="termin-merkhilfe zeit-hinweis"></label>
      </div>
      <p id="zeit-hinweis" role="status"></p>
      <p class="note">${t('Fragen zu Anzahlung, Restbetrag oder weiteren Zeiten?','Questions about deposits, balances or other times?','Spørgsmål om depositum, restbeløb eller andre tider?')} ${tel}</p>
    </section>
  </div>
<p class="schritte"><a href="registrierung.html">${copy.vorAnreise} ↗</a> <span>${t('Check-in 20 Minuten vorher · Gruppenrennen 30 Minuten','Check in 20 minutes early · 30 minutes for group races','Tjek ind 20 minutter før start · 30 minutter ved gruppeløb')}</span></p>
</section>`
}
