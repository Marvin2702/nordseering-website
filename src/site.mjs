import {registrierung,termin} from './buchung.mjs'
import fs from 'node:fs'
import {createRequire} from 'node:module'
import {lokal} from './lokal.mjs'
import {texte} from './texte.mjs'
import {metadata,pfad,sprachen} from './seo.mjs'
import {release} from './release.mjs'
import {neben as de} from './neben.mjs'
import {neben as en} from './neben-en.mjs'
import {neben as da} from './neben-da.mjs'
const domain=process.argv.includes('--release')
const {forLanguage}=createRequire(import.meta.url)('../docs/daten.js')
const source=file=>fs.readFileSync(new URL(file,import.meta.url),'utf8').replace(/\r\n/g,'\n').trim()
const logo=`<svg width="30" height="32" viewBox="0 0 42 39" aria-hidden="true"><g transform="skewX(-15) translate(11 1)" fill="currentColor"><path d="M0 0h10v10H0zm20 0h10v10H20zM10 10h10v10H10zM0 20h10v10H0zm20 0h10v10H20z"/><path d="M0 34h30v4H0z" fill="#ff5933"/></g></svg>`
const output={}
const prefix=lang=>lang==='de'?'':lang+'/'
const languageNames={de:'Deutsch',en:'English',da:'Dansk'}
for(const lang of sprachen){
const {produkte,byId,haube,zeit,euro}=forLanguage(lang)
const {ort,start,adresse,tel,anrufen,photo,profil,fragen,vorab}=lokal(lang)
const neben={de,en,da}[lang]
const t=(de,en,da)=>lang==='en'?en:lang==='da'?da:de
const copy=texte(lang)
const nav=[['preise',copy.preise],['familie',copy.kinder],['events',copy.events],['besuch',copy.besuch],['registrierung',copy.registrierung]]
function sprachwahl(id){
  const ziel=code=>domain?pfad(id,code):(lang==='de'?'':'../')+prefix(code)+id+'.html'
  return `<details class="sprache">
    <summary><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.3" ry="10"/><path d="M2 12h20"/></svg><span class="sr">${t('Sprache wählen','Choose language','Vælg sprog')} · </span>${lang.toUpperCase()}</summary>
    <div>${sprachen.map(code=>`<a hreflang="${code}" lang="${code}" href="${ziel(code)}"${code===lang?' aria-current="true"':''}>${languageNames[code]}</a>`).join('')}</div>
  </details>`
}
function header(page){
  return `<a class="skip" href="#inhalt">${copy.skip}</a>
<header><div class="wrap top">
  <a class="logo" href="index.html">${logo}<span><svg class="wortmarke" viewBox="0 0 170 22" role="img" aria-label="Nordseering Büsum"><text x="1" y="18" textLength="165" lengthAdjust="spacingAndGlyphs" fill="currentColor">Nordseering Büsum</text></svg><small>${t('Saisonstart '+start,'Opens '+start,'Åbner '+start)}</small></span></a>
  <nav id="links" aria-label="${copy.hauptmenue}">${nav.map(([key,label])=>`<a href="${key}.html"${key===page?' aria-current="page"':''}>${label}</a>`).join('')}</nav>
  ${sprachwahl(page)}
  <a class="btn book" href="buchen.html">${copy.buchen} <span aria-hidden="true">↗</span></a>
  <button type="button" class="alt" id="menu" aria-controls="links" aria-expanded="false">${copy.menue}</button>
</div></header>`
}
const footer=`<footer><div class="wrap foot">
<div><strong>${ort.name}</strong><br>${adresse}<br>${tel}<br><a href="besuch.html">${copy.zeiten} ${start}</a></div>
<div><a href="beratung.html">${copy.beratung}</a><a href="gutscheine.html">${copy.gutscheine}</a><a href="kindergeburtstag.html">${copy.geburtstag}</a></div>
<div><a href="kartbahn.html">${copy.bahn}</a><a href="bistro.html">Bistro</a><a href="eisbar.html">${copy.eisbar}</a></div>
<div><a href="aktuelles.html">${copy.aktuelles}</a><a href="kontakt.html">${copy.kontakt}</a><a href="jobs.html">${copy.jobs}</a></div>
<div><a href="impressum.html">${copy.impressum}</a><a href="datenschutz.html">${copy.datenschutz}</a><a href="agb.html">${copy.agb}</a></div>
</div></footer>`
const gear=t(
  `Bei einem Leihhelm braucht ihr eine Sturmhaube. Bringt eure eigene mit oder kauft bei Bedarf direkt vor Ort eine für ${euro(haube)}.`,
  `You need a balaclava with a borrowed helmet. Bring your own or buy one at the track for ${euro(haube)} if you need one.`,
  `Du skal bruge en elefanthue, hvis du låner en hjelm. Tag din egen med, eller køb en på banen for ${euro(haube)}, hvis du har brug for en.`
)
const from=id=>t('Ab ','From ','Fra ')+euro(byId(id).preis)
const intro=(title,body)=>`<main id="inhalt" class="wrap block"><h1>${title}</h1>\n${body}\n</main>`
const saisonDatum=new Date(ort.start+'T12:00:00Z').toLocaleDateString({de:'de-DE',en:'en-GB',da:'da-DK'}[lang],{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/Berlin'})
const onlineStart=`${copy.online} <time datetime="${ort.start}">${saisonDatum}</time>.`
const reservieren=t(`Telefonisch reservieren unter ${tel}.`,`Call ${tel} to reserve.`,`Ring på ${tel} for at reservere.`)
const home=`<main id="inhalt">
<div class="home"><div class="wrap"><div><h1>${copy.start}</h1>
<p>${profil}</p>
<small>${onlineStart} ${reservieren}</small>
<div class="actions"><a class="btn" href="preise.html">${copy.preise} ↗</a><a href="beratung.html">${copy.beratung}</a></div></div></div>${photo(39,'hero')}</div>
<div class="wrap block">
<div class="vertrauen"><a href="kartbahn.html">${copy.seit}</a><a href="kartbahn.html">${copy.zertifikat}</a><a href="bistro.html">${copy.bistro}</a></div>
<div class="cards homecards">${[
  [28,copy.einzel,copy.voraussetzung,from('einzel'),'buchen.html?angebot=einzel'],
  [7,copy.familie,copy.wahl,from('junior'),'familie.html'],
  [36,copy.gruppe,copy.runden,from('top-25')+t(' p. P.',' per person',' pr. person'),'preise.html?typ=rennen']
].map(([img,title,desc,cost,url])=>`<a class="panel homecard" href="${url}">${photo(img,'karte')}<div><h2>${title} ↗</h2><p>${desc}</p><strong>${cost}</strong></div></a>`).join('\n')}</div>
<div class="bar"><a href="besuch.html">${copy.anfahrt} ↗</a><a href="registrierung.html">${copy.anmelden} ↗</a><a href="gutscheine.html">${copy.schenken} ↗</a></div>
<section class="split"><div><h2>${copy.tag}</h2><p>${copy.planung}</p><a class="btn alt" href="events.html">${copy.firmenevent} ↗</a></div>${photo(11,'halb')}</section>
${vorab}${fragen(haube)}</div></main>`
const family=intro(copy.kinderfahrt,`<p class="lead">${copy.wer}</p>
<p><a href="beratung.html?ziel=kind">${t('Alter und Größe prüfen','Check age and height','Tjek alder og højde')} ↗</a></p>
<div class="cards family">${[
 ['junior',copy.selbst,copy.juniorGrenze,copy.juniorFrage,'kontakt.html'],
 ['twin',copy.mitfahren,copy.twinGrenze,copy.twinFrage,'kontakt.html'],
 ['einzel',copy.selbst,copy.grenze,copy.fahrtAuswahl,'buchen.html?angebot=einzel']
].map(([id,line,detail,cta,url])=>`<article class="panel tile"><span class="flagline">${line}</span><div class="pair"><h2>${byId(id).name}</h2><strong>${euro(byId(id).preis)}</strong></div><p>${detail}</p><a class="btn alt" href="${url}">${cta} ↗</a></article>`).join('\n')}</div>
<p class="note">${copy.einheit} ${gear} ${t(
  `Bei Junior und Twin bitte Verfügbarkeit, Begleitung, Ausrüstung und Registrierung vorab unter ${tel} klären.`,
  `For Junior and Twin karts, call ${tel} before your visit to check availability, supervision, equipment and registration.`,
  `Ring på ${tel} inden besøget for at høre om ledige tider, ledsagelse, udstyr og registrering til Junior- og Twin-karts.`
)}</p>
<section class="split">${photo(7,'halb')}<div><h2>${copy.gemeinsam}</h2><p>${copy.alter}</p><div class="actions"><a class="btn" href="preise.html?typ=kinder">${copy.vergleichen}</a><a href="kindergeburtstag.html">${copy.geburtstag}</a></div></div></section>${vorab}<a href="index.html#fragen">${copy.fragen} ↗</a>`)
const field=(label,id,items)=>`<label>${label}<select id="${id}">${items.map(([id,text])=>`<option value="${id}">${text}</option>`).join('')}</select></label>`
const quantity=(label,id,min,value,max=999)=>`<label>${label}<input type="number" inputmode="numeric" id="${id}" min="${min}" max="${max}" value="${value}" placeholder="${copy.alle}"${value!==''?' required':''}></label>`
function product(p){
  const n=p.min>1?10:1
  const to=p.id==='event'?'events.html#eventplaner':`buchen.html?angebot=${p.id}&amp;anzahl=${n}`
  return `<article id="${p.id}" class="panel tile" data-id="${p.id}">
  <span class="flagline">${p.min>1?t('Ab '+p.min+' Fahrern','From '+p.min+' drivers','Fra '+p.min+' kørere'):p.name}</span>
  <div class="pair"><h2>${p.name}</h2><strong>${p.preis===null?t('Anfrage','Enquire','Spørg os'):euro(p.preis)}</strong></div>
  <div class="sub"><b>${p.dauer}</b><span class="cost">${p.preis===null?euro(null):p.karte?t('je Karte','per pass','pr. kort'):p.id==='twin'?t('je Fahrt','per session','pr. tur'):t('je Fahrer','per driver','pr. kører')}</span></div>
  <p>${p.info}. ${p.inklusive}.</p>
  <details><summary>${copy.info}</summary><p>${zeit(p).replace(/\.$/,'')}. ${p.hinweis}${p.min>1?t(' Preis pro Fahrer.',' Price per driver.',' Pris pr. kører.'):''}</p></details>
  <div class="choice"><a class="btn choose" href="${to}">${copy.auswahl} ↗</a><label><input type="checkbox" value="${p.id}"> ${copy.vergleich}<span class="sr"> · ${p.name}</span></label></div>
</article>`
}
const prices=intro(copy.preise,`<p class="profil">${profil} ${onlineStart} ${reservieren}</p>
<form id="filter" class="panel">
  ${field(copy.fahrt,'art',[['alle',copy.angebote],['einzel',copy.fahrten],['kinder',copy.kinder],['rennen','Top Race'],['zeit',copy.miete],['event',copy.firma]])}
  ${quantity(copy.fahrer,'fahrer',1,'')}
  ${field(copy.umfang,'dauer',[['alle',copy.alle],[15,copy.viertel],[30,copy.halb],[45,copy.dreiviertel],[60,copy.stunde],['runden',copy.nachRunden]])}
  <button type="button" class="text" id="mehr" aria-expanded="false" aria-controls="weiteres">${copy.kosten}</button>
  <div id="weiteres">
    ${field(copy.proFahrer,'budget',[[0,copy.allePreise],...[25,30,50,60,70,80].map(v=>[v,t('Bis ','Up to ','Op til ')+euro(v)])])}
    ${field(copy.sort,'sort',[['passend',copy.passend],['preis',copy.preis],['runden',copy.meiste],['zeit',copy.dauer]])}
  </div>
  <label class="check"><input type="checkbox" id="allein"> ${copy.allein}</label>
  <button type="button" id="loeschen" class="text">${copy.reset}</button>
</form>
<div class="status"><strong id="treffer" role="status">${produkte.length} ${copy.treffer}</strong><span id="hinweis"></span><a id="ausweg" href="events.html#eventplaner" hidden>${copy.anfrage}</a><a href="beratung.html">${copy.hilfe} ↗</a></div>
<p class="note">¹ ${t(
  `Preise je Fahrer, Twin je Fahrt, 10er-Karte je Karte. ${gear}`,
  'Prices per driver, per session for Twin karts and per pass for ten sessions. '+gear,
  'Priser pr. kører, pr. tur i Twin-kart og pr. 10-turskort. '+gear
)}</p>
<section class="cards" id="pakete" aria-label="${copy.liste}">${produkte.map(product).join('\n')}</section>
<div class="compare"><button id="vergleichen" hidden type="button">${copy.vergleich}</button><button type="button" id="auswahl" hidden class="alt">${copy.leeren}</button></div>
<dialog id="vergleich" aria-labelledby="vgl"><div class="pair"><h2 id="vgl">${copy.paketvergleich}</h2><button id="schliessen" class="alt" type="button">${copy.zu}</button></div>
<p>${t(
  `Training und Qualifikation zählen zu den Runden. ${gear}`,
  'Lap counts include practice and qualifying. '+gear,
  'Træning og kvalifikation er med i det samlede antal omgange. '+gear
)}</p>
<div class="scroll" tabindex="0" role="region" aria-label="${copy.tabelle}"><table id="matrix"></table></div></dialog>${vorab}`)
const rc=intro(copy.anmelden,registrierung(t,copy,tel))
const planner=`<div id="eventplaner" class="two">
<form id="wunsch" class="panel fields">
${quantity(copy.fahrer,'team',1,10)} ${quantity(copy.gast,'gast',0,4)}
<label>${copy.termin}<input type="date" id="datum"></label>
${field(copy.zeit,'zeitfenster',[copy.offen,copy.morgens,copy.nachmittags,copy.abends].map(v=>[v,v]))}
${field(copy.format,'format',[copy.topRace,copy.wechsel,copy.mieten,copy.vorschlag].map(v=>[v,v]))}
<label class="check"><input type="checkbox" id="bistro"> ${copy.anfragen}</label></form>
<div class="panel"><h3>${copy.nachricht}</h3><p id="textvorschlag"></p><button id="kopieren" type="button">${copy.kopieren}</button><p class="note">${copy.anleitung}</p></div></div>`
const race=byId('top-25')
const event=source(lang==='de'?'event.html':'event-'+lang+'.html').replace('{eventfoto}',photo(36,'hero')).replace('<div id="eventplaner"></div>',planner)
  .replaceAll('{tarif}',race.preis).replaceAll('{grund}',10*race.preis).replaceAll('{haube}',haube).replaceAll('{extra}',10*haube).replaceAll('{summe}',10*(race.preis+haube))
const book=intro(copy.konfigurator,`<section class="panel" id="ohne-rechner"><h2>${copy.telefon}</h2>
<p>${onlineStart} ${copy.telefonInfo}</p>
<div class="actions">${anrufen}<a class="btn alt" href="preise.html">${copy.preisliste} ↗</a></div></section>
<div id="kurz" hidden>
    <a href="#bon" id="kurzpreis"></a>
    <a href="#paketwahl" id="mobil-aendern">${t('Ändern','Edit','Ret')} ↑</a>
    <button id="mobil-weiter" type="button" aria-controls="anbieter" hidden>${t('Zum Anruf','Call us','Ring til os')} ↓</button>
    <a class="btn" id="mobil-anfrage" href="tel:${ort.telefon}" hidden>${t('Anfragen','Enquire','Spørg os')} ↗</a>
</div>
<div class="config" hidden>
  <form class="panel" id="paketwahl">
    <fieldset>
      <legend><span class="nr">1</span><span id="kategorie"></span></legend>
      <label class="wechsel">${t('Fahrt ändern','Change session','Skift tur')} <span aria-hidden="true">⌄</span>
        <select id="produkt"></select>
      </label>
      <div id="varianten" class="options"></div>
      <p id="umfang"></p><p id="regel" class="note"></p>
      <a id="pakete-link" href="preise.html">${copy.pakete} ↗</a>
    </fieldset>
    <fieldset id="gruppe">
      <legend><span class="nr">2</span><label for="zahl">${t('Fahrerzahl','Drivers','Antal kørere')}</label></legend>
      <div class="zaehler">
        <button id="weniger" type="button" aria-label="${t('Ein Fahrer weniger','Remove one driver','Fjern én kører')}">−</button>
        <input id="zahl" type="number" inputmode="numeric" min="1" max="999" required aria-describedby="bahninfo">
        <button id="mehr-fahrer" type="button" aria-label="${t('Ein Fahrer mehr','Add one driver','Tilføj én kører')}">+</button>
      </div>
      <p class="note" id="bahninfo" role="status"></p>
      <button id="alternative" class="alt" type="button" hidden></button>
    </fieldset>
    <fieldset id="extras">
      <legend><span class="nr" id="extra-nr">3</span><span id="ausstattung">${t('Sturmhauben','Balaclavas','Elefanthuer')}</span></legend>
      <p>${gear}</p>
      <div class="options">
        <label><input type="radio" name="extra" value="keine" checked><span>${t('Selbst mitbringen','Bring your own','Medbring selv')}</span><strong>${euro(0)}</strong></label>
        <label><input type="radio" name="extra" value="alle"><span id="vor-ort">${copy.kaufen}</span><strong id="allepreis"></strong></label>
        <label id="teilwahl" hidden><input type="radio" name="extra" value="teil"><span>${copy.einige}</span><strong id="teilpreis"></strong></label>
      </div>
      <div id="teilfeld" hidden>${quantity(copy.neue,'neue',1,1,10)}<span id="teilhilfe" class="note"></span></div>
    </fieldset>
  </form>
  <aside class="panel bill" aria-labelledby="bon">
    <div id="motiv"></div>
    ${[28,36,7,11].map(id=>`<template id="bild-${id}">${photo(id,'karte')}</template>`).join('')}
    <span class="flagline">${copy.bon}</span><h2 id="bon" tabindex="-1"></h2>
    <div role="status" aria-atomic="true" id="rechnung"></div>
    <button id="weiter" class="btn" type="button" aria-controls="anbieter" hidden>${t('Telefonisch reservieren','Reserve by phone','Reservér pr. telefon')} ↓</button>
    <a id="ersatz" hidden class="btn" href="tel:${ort.telefon}">${copy.verfuegbar}</a>
    <p id="zahlung" data-start="${start}"></p>
    <p id="vor-anreise" hidden><a href="registrierung.html">${copy.vorAnreise} ↗</a></p>
  </aside>
</div>
${termin(t,ort,copy,saisonDatum)}
<section class="block"><h2>${copy.buchung}</h2>
<details><summary>${copy.ausgebucht}</summary><p>${copy.alternativen}</p></details>
<details><summary>${copy.bestaetigt}</summary><p>${copy.bestaetigung}</p></details></section>`)
const advice=intro(copy.beratung,`<p class="lead">${copy.beratungInfo}</p>
<div class="two">
<noscript><p class="panel">${t(
  `Vergleicht die <a href="preise.html">Fahrten und Preise</a> oder klärt eure Auswahl unter ${tel}.`,
  `Compare <a href="preise.html">sessions and prices</a> or call ${tel} for advice.`,
  `Sammenlign <a href="preise.html">ture og priser</a>, eller ring på ${tel} for at få hjælp til at vælge.`
)}</p></noscript>
<form id="hilfe" class="panel">
${field(copy.ziel,'ziel',[['gruppe',copy.rennen],['solo',copy.solo],['kind',copy.mitKind],['firma',copy.ausflug]])}
<div id="grenzen">${field(copy.eignung,'eignung',[['offen',copy.unklar],['ja',copy.ja],['nein',copy.nein]])}
<label class="check"><input type="checkbox" id="nurwir" checked> ${copy.exklusiv}</label></div>
<div id="zahlen" class="fields">${quantity(copy.fahrer,'anzahl',1,10)} ${quantity(copy.zuschauer,'zuschauer',0,0)}</div>
<div id="kinderwahl" hidden>${field(copy.kind,'kind',[['beide',copy.beide],['junior',copy.selber],['twin',copy.erwachsener]])}</div>
<div id="personencheck" class="fields" hidden>
<label>${t('Alter in Jahren','Age in years','Alder i år')}<input type="number" id="alter" inputmode="numeric" min="0" max="120" autocomplete="off"></label>
<label id="groessenfeld">${t('Körpergröße in cm','Height in cm','Højde i cm')}<input type="number" id="groesse" inputmode="numeric" min="1" max="260" autocomplete="off"></label>
</div>
</form>
<section class="panel bill"><h2>${copy.ergebnis}</h2><p id="antwort" role="status"></p><a class="btn" id="zielseite" href="preise.html">${copy.angebote}</a><p><a href="kontakt.html">${copy.persoenlich}</a></p></section></div>`)
const pages={
  index:[copy.titelStart,copy.descStart,home],
  preise:[copy.preise,copy.descPreise,prices],
  familie:[copy.titelFamilie,copy.descFamilie,family],
  registrierung:[copy.titelAnmeldung,copy.descAnmeldung,rc],
  events:[copy.titelEvents,copy.descEvents,event],
  beratung:[copy.beratung,copy.descBeratung,advice],
  buchen:[copy.titelBuchen,copy.descBuchen,book],
  ...Object.fromEntries(Object.entries(neben).map(([id,[title,description,body]])=>[id,[title,description,intro(title,body.replaceAll('{haube}',euro(haube)))]]))
}
output[lang]={}
for(const [id,[title,description,main]] of Object.entries(pages)){
  const raw=`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta content="default-src 'self'; img-src 'self' data:; connect-src '${domain?'self':'none'}'; form-action 'none'; base-uri 'none'; object-src 'none'; frame-src ${id==='registrierung'?'https://registration.rc-timing.ch':id==='buchen'?"'self'":"'none'"}" http-equiv="Content-Security-Policy">
<meta content="width=device-width, initial-scale=1" name="viewport">
${metadata(id,title+' | '+ort.name,description,main,domain,lang)}
<meta name="referrer" content="no-referrer">
<title>${title} | Nordseering Büsum</title>
<meta name="description" content="${description.replaceAll('"','&quot;')}">
<link rel="icon" href="data:,">
<link rel="preload" as="font" type="font/woff2" href="media/archivo.woff2" crossorigin>
<link rel="stylesheet" href="stil.css">
${id==='events'?'<link rel="stylesheet" href="event.css">\n':''}<script defer src="daten.js"></script>
<script defer src="seite.js"></script>${['buchen','registrierung'].includes(id)?'\n<script defer src="buchung.js"></script>':''}${id==='buchen'?'\n<script defer blocking="render" src="berater.js"></script>':id==='beratung'?'\n<script defer src="berater.js"></script>':''}
<script defer src="sprache.js"></script>
</head>
<body>
${header(id)}
${main}
${footer}
</body>
</html>`.trim().split('\n').map(l=>l.trimEnd()).join('\n')+'\n'
  output[lang][id]=raw
  if(domain)continue
  const html=lang==='de'?raw:raw.replace(/((?:src|href|srcset)="|, )(?=media\/|(?:stil|event)\.css"|(?:berater|buchung|daten|seite|sprache)\.js")/g,'$1../')
  const folder=new URL('../docs/'+prefix(lang),import.meta.url)
  const out=new URL(id+'.html',folder)
  if(process.argv.includes('--check')){
    if(html!==fs.readFileSync(out,'utf8').replace(/\r\n/g,'\n'))throw Error(id+'.html ist veraltet. Bitte node src/site.mjs ausführen.')
  }else{
    fs.mkdirSync(folder,{recursive:true})
    fs.writeFileSync(out,html)
  }
}
}
if(domain)release(output)
console.log(Object.keys(output.de).length*sprachen.length+' Seiten '+(process.argv.includes('--check')?'geprüft':'erstellt'))
