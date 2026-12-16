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
  <div class="two">
    <section class="panel">
      <span class="flagline">${t('Eure Auswahl','Your selection','Jeres valg')}</span>
      <h2 id="termin-titel" tabindex="-1">${t('Termin &amp; Buchung','Date &amp; booking','Dato og booking')}</h2>
      <p id="termin-auswahl"></p>
      <div class="fields">
        <label>${t('Wunschtag','Preferred date','Ønsket dato')}<input type="date" id="wunschtag" min="${ort.start}" aria-describedby="zeit-hinweis"></label>
        <label>${t('Wunschuhrzeit','Preferred time','Ønsket tid')}<input type="time" id="wunschzeit" aria-describedby="zeit-hinweis"></label>
      </div>
      <p id="zeit-hinweis" role="status"></p>
      <p class="note">${t('Datum und Uhrzeit sind eine Merkhilfe für euren Anruf. Sie werden weder übermittelt noch reserviert.','Keep your preferred date and time handy for your call. These details are not sent and no slot is reserved.','Brug dato og tid som huskeliste til opkaldet. Oplysningerne sendes ikke, og der reserveres ingen tid.')}</p>
      <div class="actions"><a class="btn alt" href="tel:${ort.telefon}">${t('Termin erfragen','Ask about a time','Spørg om en tid')} · ${ort.anzeige}</a><a href="#paketwahl">${t('Auswahl ändern','Change selection','Ret valget')}</a></div>
    </section>
    <section class="panel modul" aria-labelledby="buchung-titel">
      <span class="flagline">Regiondo</span>
      <h2 id="buchung-titel">${t('Onlinebuchung','Online booking','Onlinebooking')}</h2>
      <p id="buchung-info">${t(
        'Die Testseite zeigt das ausgewählte Angebot von Regiondo. Hier könnt ihr keine Plätze reservieren oder bezahlen.',
        'This preview shows your selected offer from Regiondo in German. Reservations and payments are disabled here.',
        'Her vises det valgte tilbud fra Regiondo på tysk. Du kan ikke reservere eller betale i denne visning.'
      )}</p>
      <div id="regiondo-view" hidden></div>
      <p id="regiondo-status" role="status"></p>
      <button id="regiondo-laden" type="button" aria-controls="regiondo-view" aria-expanded="false" aria-describedby="regiondo-daten">${t('Angebot hier laden','Load offer here','Indlæs tilbud her')}</button>
      <p class="note" id="regiondo-daten">${t(
        'Beim Laden erhält Regiondo die Produktkennung, eure IP-Adresse und Browserdaten. Der Anbieter kann Cookies setzen.',
        'When you load the offer, Regiondo receives the product ID, your IP address and browser details. It may set cookies.',
        'Når du indlæser tilbuddet, modtager Regiondo produktnummer, IP-adresse og browseroplysninger. Tjenesten kan gemme cookies.'
      )} <a href="datenschutz.html">${copy.datenschutz}</a></p>
      <p>${t('Anzahlung und Restbetrag sind noch offen. Bei Fragen oder fehlenden Terminen ruft uns an','For deposits, outstanding balances or other dates, call us on','Ring til os om depositum, restbeløb eller andre tider')} · ${tel}</p>
    </section>
  </div>
  <p class="schritte"><a href="registrierung.html">${copy.vorAnreise} ↗</a> <span>${t('Check-in 20 Minuten vorher · Gruppenrennen 30 Minuten','Check in 20 minutes early · 30 minutes for group races','Tjek ind 20 minutter før start · 30 minutter ved gruppeløb')}</span></p>
</section>`
}
