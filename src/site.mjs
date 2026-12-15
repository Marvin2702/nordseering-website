import fs from 'node:fs'
import {createRequire} from 'node:module'
import {ort,start,adresse,tel,anrufen,photo,profil,fragen,vorab} from './standort.mjs'
import {metadata} from './seo.mjs'
import {release} from './release.mjs'
import {neben} from './neben.mjs'
const domain=process.argv.includes('--release')
const {produkte,byId,haube,zeit}=createRequire(import.meta.url)('../docs/daten.js')
const source=file=>fs.readFileSync(new URL(file,import.meta.url),'utf8').replace(/\r\n/g,'\n').trim()
const logo=`<svg width="30" height="32" viewBox="0 0 42 39" aria-hidden="true"><g transform="skewX(-15) translate(11 1)" fill="currentColor"><path d="M0 0h10v10H0zm20 0h10v10H20zM10 10h10v10H10zM0 20h10v10H0zm20 0h10v10H20z"/><path d="M0 34h30v4H0z" fill="#ff5933"/></g></svg>`
const nav=[['preise','Fahrten &amp; Preise'],['familie','Kinder'],['events','Firmenevents'],['besuch','Euer Besuch'],['registrierung','Registrierung']]
function header(page){
  return `<a class="skip" href="#inhalt">Zum Inhalt</a>
<header><div class="wrap top">
  <a class="logo" href="index.html">${logo}<span>Nordseering Büsum<small>Saisonstart ${start}</small></span></a>
  <nav id="links" aria-label="Hauptmenü">${nav.map(([key,label])=>`<a href="${key}.html"${key===page?' aria-current="page"':''}>${label}</a>`).join('')}</nav>
  <a class="btn book" href="buchen.html">Buchen <span aria-hidden="true">↗</span></a>
  <button type="button" class="alt" id="menu" aria-controls="links" aria-expanded="false">Menü</button>
</div></header>`
}
const footer=`<footer><div class="wrap foot">
<div><strong>${ort.name}</strong><br>${adresse}<br>${tel}<br><a href="besuch.html">Öffnungszeiten ab ${start}</a></div>
<div><a href="beratung.html">Fahrt finden</a><a href="gutscheine.html">Gutscheine</a><a href="kindergeburtstag.html">Kindergeburtstag</a></div>
<div><a href="kartbahn.html">Kartbahn</a><a href="bistro.html">Bistro</a><a href="eisbar.html">Eisbar</a></div>
<div><a href="aktuelles.html">Aktuelles</a><a href="kontakt.html">Kontakt</a><a href="jobs.html">Jobs</a></div>
<div><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a><a href="agb.html">AGB</a></div>
</div></footer>`
const gear=`Bei einem Leihhelm braucht ihr eine Sturmhaube. Ihr könnt eure eigene mitbringen oder für ${haube} € eine kaufen.`
const intro=(title,body)=>`<main id="inhalt" class="wrap block"><h1>${title}</h1>\n${body}\n</main>`
const home=`<main id="inhalt">
<div class="home"><div class="wrap"><div><h1>Kartfahren in Büsum</h1>
<p>${profil}</p>
<div class="actions"><a class="btn" href="preise.html">Fahrten &amp; Preise ↗</a><a href="beratung.html">Fahrt finden</a></div></div></div>${photo(39,'hero')}</div>
<div class="wrap block">
<div class="vertrauen"><a href="kartbahn.html">Seit 1998 an der Nordsee</a><a href="kartbahn.html">RiMO Alpha 2 mit TÜV-GS-Zeichen</a><a href="bistro.html">Bistro mit Streckenblick</a></div>
<div class="cards homecards">${[
  [28,'Einzelfahrt','9 PS · ab 16 Jahren und 160 cm','Ab '+byId('einzel').preis+' €','buchen.html?angebot=einzel'],
  [7,'Mit Kindern','Junior-Kart ab 10 Jahren oder im Twin mitfahren','Ab '+byId('junior').preis+' €','familie.html'],
  [36,'Mit dem Team','Top Race · 25 bis 55 Runden','Ab '+byId('top-25').preis+' € p. P.','preise.html?typ=rennen']
].map(([img,title,desc,cost,url])=>`<a class="panel homecard" href="${url}">${photo(img,'karte')}<div><h2>${title} ↗</h2><p>${desc}</p><strong>${cost}</strong></div></a>`).join('\n')}</div>
<div class="bar"><a href="besuch.html">Öffnungszeiten &amp; Anfahrt ↗</a><a href="registrierung.html">Fahrer registrieren ↗</a><a href="gutscheine.html">Gutschein verschenken ↗</a></div>
<section class="split"><div><h2>Mit dem Team an die Nordsee</h2><p>Plant euren Betriebsausflug in Schleswig-Holstein. Vergleicht Rennformate, rechnet das Budget für zehn Fahrer durch und plant die Gäste im Bistro gleich mit ein.</p><a class="btn alt" href="events.html">Firmenevent in Büsum ↗</a></div>${photo(11,'halb')}</section>
${vorab}${fragen(haube)}</div></main>`
const family=intro('Mit Kindern fahren',`<p class="lead">Wer fährt selbst, wer fährt mit? Alle drei Fahrten dauern etwa 15 Minuten.</p>
<div class="cards family">${[
 ['junior','Selbst fahren','Ab 10 Jahren und 150 cm. Beide Bedingungen müssen erfüllt sein.','Junior-Kart anfragen','kontakt.html'],
 ['twin','Mitfahren','3 bis 10 Jahre und noch zu klein fürs Junior-Kart. Ein Erwachsener fährt.','Twin-Kart anfragen','kontakt.html'],
 ['einzel','Selbst fahren','Ab 16 Jahren und 160 cm. Beide Bedingungen müssen erfüllt sein.','Fahrt auswählen','buchen.html?angebot=einzel']
].map(([id,line,detail,cta,url])=>`<article class="panel tile"><span class="flagline">${line}</span><div class="pair"><h2>${byId(id).name}</h2><strong>${byId(id).preis} €</strong></div><p>${detail}</p><a class="btn alt" href="${url}">${cta} ↗</a></article>`).join('\n')}</div>
<p class="note">Richtpreise je Fahrt. ${gear} Bei Junior und Twin bitte Verfügbarkeit, Begleitung, Ausrüstung und Registrierung vorab unter ${tel} klären.</p>
<section class="split">${photo(7,'halb')}<div><h2>Gemeinsam auf die Bahn?</h2><p>Haltet Alter und Größe der Kinder bereit. Wir helfen bei der Kartwahl und klären, wer gemeinsam fahren kann.</p><div class="actions"><a class="btn" href="preise.html?typ=kinder">Kinderangebote vergleichen</a><a href="kindergeburtstag.html">Kindergeburtstag</a></div></div></section>${vorab}<a href="index.html#fragen">Häufige Fragen vor eurer Kartfahrt ↗</a>`)
const field=(label,id,items)=>`<label>${label}<select id="${id}">${items.map(([id,text])=>`<option value="${id}">${text}</option>`).join('')}</select></label>`
const quantity=(label,id,min,value,max=999)=>`<label>${label}<input type="number" inputmode="numeric" id="${id}" min="${min}" max="${max}" value="${value}" placeholder="Alle"${value!==''?' required':''}></label>`
function product(p){
  const n=p.min>1?10:1
  const to=p.id==='event'?'events.html#eventplaner':`buchen.html?angebot=${p.id}&amp;anzahl=${n}`
  return `<article id="${p.id}" class="panel tile" data-id="${p.id}">
  <span class="flagline">${p.min>1?'Ab '+p.min+' Fahrern':p.name}</span>
  <div class="pair"><h2>${p.name}</h2><strong>${p.preis===null?'Anfrage':p.preis+' €'}</strong></div>
  <div class="sub"><b>${p.dauer}</b><span class="cost">${p.preis===null?'Auf Anfrage':p.karte?'je Karte':p.id==='twin'?'je Fahrt':'je Fahrer'}</span></div>
  <p>${p.info}. ${p.inklusive}.</p>
  <details><summary>Gut zu wissen</summary><p>${zeit(p).replace(/\.$/,'')}. ${p.hinweis}${p.min>1?' Preis pro Fahrer.':''}</p></details>
  <div class="choice"><a class="btn choose" href="${to}">Auswählen ↗</a><label><input type="checkbox" value="${p.id}"> Vergleichen<span class="sr"> · ${p.name}</span></label></div>
</article>`
}
const prices=intro('Fahrten &amp; Preise',`<p class="profil">${profil}</p>
<form id="filter" class="panel">
  ${field('Fahrt','art',[['alle','Alle Angebote'],['einzel','Einzelfahrten'],['kinder','Kinder'],['rennen','Top Race'],['zeit','Bahnmiete'],['event','Firmenevent']])}
  ${quantity('Fahrer','fahrer',1,'')}
  ${field('Fahrumfang','dauer',[['alle','Alle'],[15,'15 Minuten'],[30,'30 Minuten'],[45,'45 Minuten'],[60,'60 Minuten'],['runden','Nach Runden']])}
  <button type="button" class="text" id="mehr" aria-expanded="false" aria-controls="weiteres">Preis &amp; Sortierung +</button>
  <div id="weiteres">
    ${field('Preis je Fahrer¹','budget',[[0,'Alle Preise'],...[25,30,50,60,70,80].map(v=>[v,'Bis '+v+' €'])])}
    ${field('Sortierung','sort',[['passend','Passende zuerst'],['preis','Preis aufsteigend'],['runden','Meiste Runden'],['zeit','Längste Fahrt']])}
  </div>
  <label class="check"><input type="checkbox" id="allein"> Bahn für uns</label>
  <button type="button" id="loeschen" class="text">Zurücksetzen</button>
</form>
<div class="status"><strong id="treffer" role="status">${produkte.length} Angebote</strong><span id="hinweis"></span><a id="ausweg" href="events.html#eventplaner" hidden>Event anfragen</a><a href="beratung.html">Hilfe bei der Auswahl ↗</a></div>
<p class="note">¹ Richtpreise je Fahrer, Twin je Fahrt, 10er-Karte je Karte. Beim Leihhelm ist eine Sturmhaube Pflicht. Eigene mitbringen oder für ${haube} € kaufen.</p>
<noscript><p>Alle Fahrten im Überblick. Für einen Termin ruft uns unter ${tel} an.</p></noscript>
<section class="cards" id="pakete" aria-label="Fahrangebote">${produkte.map(product).join('\n')}</section>
<div class="compare"><button id="vergleichen" hidden type="button">Vergleichen</button><button type="button" id="auswahl" hidden class="alt">Leeren</button></div>
<dialog id="vergleich" aria-labelledby="vgl"><div class="pair"><h2 id="vgl">Paketvergleich</h2><button id="schliessen" class="alt" type="button">Schließen</button></div>
<p>Training und Qualifikation zählen zu den Runden. Richtpreise ohne Extras. Sturmhaube bei Leihhelm mitbringen oder für ${haube} € kaufen.</p>
<div class="scroll" tabindex="0" role="region" aria-label="Vergleichstabelle"><table id="matrix"></table></div></dialog>${vorab}`)
const rc=intro('Fahrer registrieren',`<p class="lead">Registriert euch vor der Anreise bei RC-Timing. Eine Registrierung reserviert keinen Startplatz.</p>
<div class="two"><section class="panel"><h2>RC-Timing</h2><p id="rc-hinweis">Erst beim Laden stellt euer Browser eine Verbindung zu RC-Timing her. Der Anbieter erhält dabei unter anderem eure IP-Adresse und Browserdaten und kann Cookies setzen.</p>
<button type="button" id="rc-start" aria-expanded="false" aria-controls="rc-view" aria-describedby="rc-hinweis">RC-Timing hier laden</button>
<p class="note">Nur Ansicht. Der erste Schritt fragt nach Geschlecht, Nachname, Vorname und Geburtstag. Eingaben und Absenden sind hier gesperrt.</p>
<div id="rc-view"></div>
<p>Zur vollständigen Anmeldung oder bei Ladeproblemen <a id="rc-link" href="https://registration.rc-timing.ch/887c158e-f7d8-11e9-8f0b-362b9e155667/de" rel="noreferrer">RC-Timing im selben Tab öffnen</a>.</p></section>
<section class="panel"><h2>Was braucht ihr?</h2><p>Jeder Fahrer registriert sich selbst. Wenn ihr schon eine Kundenkarte habt, bringt sie bitte zur Bahn mit.</p><p>Bei Kindern, Begleitpersonen oder Fragen zum Konto ruft vorab an unter ${tel}.</p><a href="buchen.html">Zur Fahrtauswahl ↗</a></section></div>`)
const planner=`<div id="eventplaner" class="two">
<form id="wunsch" class="panel fields">
${quantity('Fahrer','team',1,10)} ${quantity('Gäste ohne Fahrt','gast',0,4)}
<label>Wunschtag (optional)<input type="date" id="datum"></label>
${field('Zeitfenster','zeitfenster',['flexibel','vormittags','nachmittags','abends'].map(v=>[v,v]))}
${field('Format','format',['ein Top Race','ein Teamrennen mit Wechseln','eine Bahnmiete','eine Beratung zur Rennform'].map(v=>[v,v]))}
<label class="check"><input type="checkbox" id="bistro"> Bistro mit anfragen</label></form>
<div class="panel"><h3>Eure Nachricht</h3><p id="textvorschlag"></p><button id="kopieren" type="button">Anfragetext kopieren</button><p class="note">Ihr könnt den Text in eure E-Mail einfügen oder als Telefonnotiz nutzen. Es wird nichts gesendet.</p></div></div>`
const race=byId('top-25')
const event=source('event.html').replace('{eventfoto}',photo(36,'hero')).replace('<div id="eventplaner"></div>',planner)
  .replaceAll('{tarif}',race.preis).replaceAll('{grund}',10*race.preis).replaceAll('{haube}',haube).replaceAll('{extra}',10*haube).replaceAll('{summe}',10*(race.preis+haube))
const ticket=byId('einzel')
const book=intro('Fahrt zusammenstellen',`<noscript><section class="panel"><h2>Telefonisch buchen</h2>
<p>Wählt eine Fahrt aus der Preisliste und nennt uns die Wunschzeit und die Fahrerzahl. Wir prüfen, wann ihr fahren könnt.</p>
<div class="actions">${anrufen}<a class="btn alt" href="preise.html">Fahrten und Preisliste ↗</a></div></section></noscript>
<p class="profil">Feste Startzeit · Check-in 20 Min. vorher, bei Gruppenrennen 30 Min. · <a href="registrierung.html">Vor der Anreise registrieren</a></p>
<a href="#bon" id="kurz">${ticket.name} · Richtpreis<strong>${ticket.preis} € ↓</strong></a>
<div class="config">
  <form id="paketwahl">
    <fieldset><legend>1. Fahrt auswählen</legend>
      ${field('Paket','produkt',produkte.filter(p=>p.id!=='event').map(p=>[p.id,p.name+' · '+(p.preis===null?'auf Anfrage':p.preis+' €')]))}
      <div id="varianten" class="options"></div><p id="umfang">${ticket.dauer} · ${zeit(ticket)}. ${ticket.info}. ${ticket.inklusive}.</p><p id="regel" class="note">${ticket.hinweis}</p>
      <a href="preise.html">Alle Pakete vergleichen ↗</a>
    </fieldset>
    <fieldset id="gruppe"><legend>2. Wer fährt?</legend>
      ${quantity('Anzahl der Fahrer','zahl',1,1)}
      <p class="note" id="bahninfo">Bei Einzeltickets ist die Bahn nicht exklusiv. Prüft die freien Plätze für euren Lauf.</p>
    </fieldset>
    <fieldset id="extras"><legend id="ausstattung">3. Sturmhauben</legend>
      <p>${gear}</p>
      <div class="options">
        <label><input type="radio" name="extra" value="keine" checked><span><b>Schon vorhanden</b><small>Alle bringen eine mit</small></span><strong>0 €</strong></label>
        <label><input type="radio" name="extra" value="alle"><span><b>Für alle kaufen</b><small>${haube} € je Haube</small></span><strong id="allepreis"></strong></label>
        <label id="teilwahl" hidden><input type="radio" name="extra" value="teil"><span><b>Für einige kaufen</b><small>Anzahl selbst wählen</small></span></label>
      </div>
      <div id="teilfeld" hidden>${quantity('Neue Sturmhauben','neue',1,1,10)}</div>
    </fieldset>
  </form>
  <div><aside class="panel bill" aria-labelledby="bon">
    <span class="flagline">Eure Auswahl</span><h2 id="bon">${ticket.name}</h2>
    <div role="status" id="rechnung"><div>1 × ${ticket.preis} €<strong>${ticket.preis} €</strong></div><div>0 neue Hauben<strong>0 €</strong></div><div class="sum">Richtpreis<strong>${ticket.preis} €</strong></div></div>
    <p class="note">Unverbindliche Rechnung. Kein Buchungsabschluss und keine Zahlung auf dieser Seite.</p>
    <p id="zahlung">Onlinebuchung ab ${start}. Fragt uns bei Unklarheiten zum Gesamtpreis oder zur Verfügbarkeit.</p><a id="weiter" class="btn" href="tel:${ort.telefon}"${domain?'':' data-katalog="https://www.nordseering.de/gruppen.php?re-product-id="'}>Verfügbarkeit anfragen</a>
    <p><a href="registrierung.html">Vor der Fahrt registrieren ↗</a></p>
  </aside></div>
</div>
<div id="anbieter"></div>
<section class="block"><h2>Rund um eure Buchung</h2>
<details><summary>Der Wunschtermin ist ausgebucht</summary><p>Nennt uns Datum, Fahrerzahl und Paket. Wir prüfen den nächsten freien Lauf oder mehrere Startzeiten für eure Gruppe.</p><a class="btn alt" href="tel:${ort.telefon}">Nächste freie Startzeit erfragen · ${ort.anzeige}</a></details>
<details><summary>Die Buchung wurde unterbrochen</summary><p>Prüft zuerst, ob eine Bestätigung eingegangen ist. Bei unklarem Zahlungsstatus klärt den Vorgang unter ${tel}, bevor ihr erneut bucht.</p></details>
<details><summary>Wie geht es nach der Bestätigung weiter?</summary><p>Registriert euch vor der Anreise und bringt die Bestätigung mit. Für eine Einzelfahrt 20 Minuten, für Gruppenrennen 30 Minuten vor dem Start da sein.</p></details></section>`)
const advice=intro('Fahrt finden',`<p class="lead">Zählt nur diejenigen, die selbst fahren. Mitfahrer und Zuschauer gebt ihr getrennt an.</p>
<div class="two">
<noscript><p class="panel">Vergleicht die <a href="preise.html">Fahrten und Preise</a> oder klärt eure Auswahl unter ${tel}.</p></noscript>
<form id="hilfe" class="panel">
${field('Was plant ihr?','ziel',[['gruppe','Ein Rennen in der Gruppe'],['solo','Eine Einzelfahrt'],['kind','Fahren mit Kindern'],['firma','Einen Betriebsausflug']])}
<div id="zahlen" class="fields">${quantity('Fahrer','anzahl',1,10)} ${quantity('Zuschauer','zuschauer',0,0)}</div>
<div id="grenzen">${field('Sind alle Fahrer mindestens 16 Jahre alt, 160 cm groß und höchstens 120 kg schwer?','eignung',[['offen','Noch unklar'],['ja','Ja'],['nein','Nein']])}
<label class="check"><input type="checkbox" id="nurwir" checked> Wir möchten die Bahn für uns</label></div>
<div id="kinderwahl" hidden>${field('Wer soll fahren?','kind',[['beide','Beides vergleichen'],['junior','Das Kind selbst'],['twin','Ein Erwachsener mit Kind']])}</div>
</form>
<section class="panel bill"><h2>Eure Möglichkeiten</h2><p id="antwort" role="status"></p><a class="btn" id="zielseite" href="preise.html">Alle Angebote</a><p><a href="kontakt.html">Persönlich beraten lassen</a></p></section></div>`)
const pages={
  index:['Kartfahren in Büsum an der Nordsee','Outdoor-Kartbahn direkt an der Nordsee. Findet eure Einzelfahrt, Kinderkarts und Gruppenrennen mit Preisen und Anfahrt in Büsum.',home],
  preise:['Fahrten &amp; Preise','Vergleicht Preise, Fahrzeiten, Rennrunden und Leistungen der Kartbahn in Büsum. Filtert nach Fahrerzahl, Budget und eigener Bahn.',prices],
  familie:['Kartfahren mit Kindern in Büsum','Junior-Kart oder als Kind im Twin-Kart mitfahren? Vergleicht Preise, Mindestalter und Körpergröße für eure Fahrt in Büsum.',family],
  registrierung:['Fahrerregistrierung bei RC-Timing','Öffnet die RC-Timing-Registrierung für den Nordseering und plant euren Check-in in Büsum.',rc],
  events:['Firmenevent auf der Kartbahn in Büsum','Plant euren Betriebsausflug in Schleswig-Holstein. Teamrennen auf der Outdoor-Kartbahn in Büsum, Beispielbudget, Bistro und Anfrage für euer Firmenevent an der Nordsee.',event],
  beratung:['Fahrt finden','Findet eine passende Kartfahrt für einzelne Fahrer, Familien oder eure Gruppe.',advice],
  buchen:['Kartfahrt buchen','Wählt ein Paket, die Anzahl der Fahrer und die Ausrüstung. Seht eure Kosten vor der Terminwahl.',book],
  ...Object.fromEntries(Object.entries(neben).map(([id,[title,description,body]])=>[id,[title,description,intro(title,body)]]))
}
const output={}
for(const [id,[title,description,main]] of Object.entries(pages)){
  const html=`<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta content="default-src 'self'; img-src 'self' data:; connect-src '${domain?'self':'none'}'; form-action 'none'; base-uri 'none'; object-src 'none'; frame-src ${id==='registrierung'?'https://registration.rc-timing.ch':"'none'"}" http-equiv="Content-Security-Policy">
<meta content="width=device-width, initial-scale=1" name="viewport">
${metadata(id,title+' | '+ort.name,description,main,domain)}
<meta name="referrer" content="no-referrer">
<title>${title} | Nordseering Büsum</title>
<meta name="description" content="${description.replaceAll('"','&quot;')}">
<link rel="icon" href="data:,">
<link rel="preload" as="font" type="font/woff2" href="media/archivo.woff2" crossorigin>
<link rel="stylesheet" href="stil.css">
${id==='events'?'<link rel="stylesheet" href="event.css">\n':''}<script defer src="daten.js"></script>
<script defer src="seite.js"></script>${['buchen','beratung'].includes(id)?'\n<script defer src="berater.js"></script>':''}
</head>
<body>
${header(id)}
${main}
${footer}
</body>
</html>`.trim().split('\n').map(l=>l.trimEnd()).join('\n')+'\n'
  if(domain){output[id]=html;continue}
  const out=new URL('../docs/'+id+'.html',import.meta.url)
  if(process.argv.includes('--check')){
    if(html!==fs.readFileSync(out,'utf8').replace(/\r\n/g,'\n'))throw Error(id+'.html ist veraltet. Bitte node src/site.mjs ausführen.')
  }else fs.writeFileSync(out,html)
}
if(domain)release(output)
console.log(Object.keys(pages).length+' Seiten '+(process.argv.includes('--check')?'geprüft':'erstellt'))
