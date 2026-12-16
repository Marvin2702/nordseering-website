export const ort = {
  name:'Nordseering Büsum', haus:'Segeltörn 1', plz:'25761', stadt:'Büsum',
  telefon:'+4948349628962', anzeige:'04834 9628962',
  latitude:54.1271133, longitude:8.8714104,
  start:'2027-04-01',
  web:'https://www.nordseering.de/',
  karte:'https://www.google.com/maps/search/?api=1&query=Nordseering%20B%C3%BCsum%2C%20Segelt%C3%B6rn%201&query_place_id=ChIJMydspN90tEcRAAG3_7D2YEM',
  woche:[
    {tage:['Monday'],label:'Montag',von:'00:00',bis:'00:00'},
    {tage:['Tuesday','Wednesday','Thursday','Friday'],label:'Dienstag bis Freitag',von:'14:00',bis:'18:00'},
    {tage:['Saturday','Sunday'],label:'Samstag und Sonntag',von:'11:00',bis:'18:00'}
  ]
}
export const start=ort.start.split('-').reverse().join('.')
export const tel=`<a href="tel:${ort.telefon}">${ort.anzeige}</a>`
export const anrufen=`<a class="btn" href="tel:${ort.telefon}">${ort.anzeige} anrufen</a>`
export const route=`<a href="${ort.karte.replaceAll('&','&amp;')}" rel="noreferrer">Nordseering in Google Maps öffnen ↗</a>`
export const adresse=`${ort.haus} · ${ort.plz} ${ort.stadt}`
export const profil='700 Meter Outdoor-Kartbahn direkt an der Nordsee in Büsum.'
export const zeiten=`<table class="zeiten"><caption>Öffnungszeiten ab <time datetime="${ort.start}">${start}</time></caption>
<tbody>${ort.woche.map(row=>`<tr><th scope="row">${row.label}</th><td>${row.von===row.bis?'Ruhetag':row.von+'–'+row.bis+' Uhr'}</td></tr>`).join('\n')}</tbody></table>`
export const vorab=`<aside class="schritte" aria-label="Vor der Fahrt"><a href="buchen.html">Feste Startzeit wählen</a><a href="registrierung.html">Vor der Anreise registrieren</a><span><b>Check-in</b> 20 Min. vorher · Gruppenrennen 30 Min.</span></aside>`
export const bilder={
  3:[1280,766,'Vier Karts auf der Geraden vor den Panoramafenstern des Bistros in Büsum'],
  7:[1280,854,'Mehrere Karts in der Kurve vor der Einfahrt zur Boxengasse des Nordseerings'],
  11:[1280,505,'Blick über die Kurven der Outdoor-Kartbahn in Büsum zum Deich und zur Nordsee'],
  28:[1280,723,'Fahrer mit rotem Helm im RiMO-Kart auf der Outdoor-Bahn direkt an der Nordsee in Büsum'],
  36:[1280,536,'Karts in zwei Reihen auf der Startgeraden direkt an der Nordsee in Büsum'],
  39:[1600,963,'Drei Fahrer in einer von Reifen gesäumten Kurve des Nordseerings in Büsum']
}
export function photo(id,typ='photo',motive=bilder){
  const [w,h,alt]=motive[id]
  const priority=typ==='hero'?'fetchpriority="high"':'loading="lazy" decoding="async"'
  const sizes={hero:'(max-width: 740px) 100vw, 56vw',karte:'(max-width: 740px) 32vw, 420px',halb:'(max-width: 740px) 100vw, 630px',photo:'(max-width: 1280px) 100vw, 1260px'}
  return `<img${typ==='photo'?' class="photo"':''} src="media/${id}.webp" srcset="media/${id}-klein.webp 760w, media/${id}.webp ${w}w" sizes="${sizes[typ]}" width="${w}" height="${h}" alt="${alt}" ${priority}>`
}
export function fragen(haube){
  const faq=[
    ['Wann muss ich an der Kartbahn sein?', 'Bei einer Einzelfahrt mit fester Startzeit müsst ihr 20 Minuten vorher eingecheckt sein. Für ein Gruppenrennen kommt bitte 30 Minuten vor dem Start. Bringt festes Schuhwerk und eure Buchungsbestätigung mit.'],
    ['Muss ich mich vor der Fahrt registrieren?', '<a href="registrierung.html">Registriert euch vor der Anreise bei RC-Timing</a> und bringt eine vorhandene Kundenkarte mit. Jeder Fahrer braucht eine Registrierung. Einen Startplatz bucht ihr separat.'],
    ['Brauche ich einen eigenen Helm?', `Ihr könnt einen Integralhelm mitbringen oder einen Helm ausleihen. Beim Leihhelm braucht ihr eine Sturmhaube. Bringt eure eigene mit oder kauft bei Bedarf direkt vor Ort eine für ${haube} €.`],
    ['Darf ich nach einem Bier noch fahren?', 'Nein. Am Steuer gilt 0,0 Promille. Plant alkoholische Getränke erst nach der letzten Fahrt ein.'],
    ['Kann ich spontan vorbeikommen?', `Ein Gruppenrennen kann die Strecke belegen. Ruft vor der Anfahrt unter ${tel} an oder <a href="buchen.html">wählt eine feste Startzeit</a>.`],
    ['Wie viele Fahrer brauchen wir für ein eigenes Rennen?', 'Bahnmiete ist ab sieben Fahrern möglich, Top Race je nach Paket ab acht oder zehn. Für die eigene Bahn plant mit zehn Fahrern. Für größere Gruppen könnt ihr <a href="events.html#eventplaner">mehrere Läufe oder Fahrerwechsel anfragen</a>.'],
    ['Welches Kart passt zu meinem Kind?', '<a href="familie.html">Junior-Kart ab 10 Jahren</a> und mindestens 150 cm, 9-PS-Kart ab 16 Jahren und mindestens 160 cm. Im Twin-Kart können Kinder von 3 bis 10 Jahren, die noch zu klein fürs Junior-Kart sind, mit einem Erwachsenen am Steuer mitfahren.'],
    ['Wird unsere Fahrt bei Regen abgesagt?', `Gruppenrennen finden auch bei Regen statt. Bei Unwetter oder möglicher Streckensperrung ruft bitte vor der Abfahrt unter ${tel} an. Haltet die Buchungsbestätigung bereit, damit wir den Termin und mögliche Alternativen prüfen können.`]
  ]
  return `<section class="block" id="fragen"><h2>Fragen vor der Fahrt</h2>${faq.map(([frage,antwort])=>`<details><summary>${frage}</summary><p>${antwort}</p></details>`).join('\n')}</section>`
}
