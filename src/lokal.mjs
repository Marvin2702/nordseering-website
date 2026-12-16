import * as de from './standort.mjs'
import {fragenInternational} from './faq.mjs'

const alt={
  3:['Four karts on the straight in front of the bistro windows in Büsum','Fire karts på langsiden foran bistroens panoramavinduer i Büsum'],
  7:['Karts rounding the bend before the pit lane entrance at Nordseering','Karts i svinget før indkørslen til pitten på Nordseering'],
  11:['View across the bends of the outdoor karting track in Büsum towards the dyke and the North Sea','Udsigt over gokartbanens sving i Büsum mod diget og Nordsøen'],
  28:['Driver in a red helmet in a RiMO kart on the outdoor track by the North Sea in Büsum','Kører med rød hjelm i en RiMO-kart på udendørsbanen ved Nordsøen i Büsum'],
  36:['Two rows of karts on the start straight by the North Sea in Büsum','Karts i to rækker på startlangsiden ved Nordsøen i Büsum'],
  39:['Three drivers rounding a tyre-lined bend at Nordseering in Büsum','Tre kørere i et sving med dækværn på Nordseering i Büsum']
}

export function lokal(lang){
  if(lang==='de')return de
  if(!['en','da'].includes(lang))throw Error('Unbekannte Sprache '+lang)
  const t=(en,da)=>lang==='en'?en:da
  const days=t(['Monday','Tuesday to Friday','Saturday and Sunday'],['Mandag','Tirsdag til fredag','Lørdag og søndag'])
  const ort={...de.ort,anzeige:'+49 4834 9628962',woche:de.ort.woche.map((r,i)=>({...r,label:days[i]}))}
  const start=new Intl.DateTimeFormat(t('en-GB','da-DK'),{dateStyle:'long',timeZone:'UTC'}).format(new Date(ort.start))
  const tel=`<a href="tel:${ort.telefon}">${ort.anzeige}</a>`
  const anrufen=`<a class="btn" href="tel:${ort.telefon}">${t('Call','Ring til')} ${ort.anzeige}</a>`
  const route=`<a href="${ort.karte.replaceAll('&','&amp;')}" rel="noreferrer">${t('Open Nordseering in Google Maps','Åbn Nordseering i Google Maps')} ↗</a>`
  const profil=t('A 700-metre outdoor karting track right by the North Sea in Büsum.','700 meter udendørs gokartbane direkte ved Nordsøen i Büsum.')
  const zeiten=`<table class="zeiten"><caption>${t('Opening hours from','Åbningstider fra')} <time datetime="${ort.start}">${start}</time></caption>
<tbody>${ort.woche.map(row=>`<tr><th scope="row">${row.label}</th><td>${row.von===row.bis?t('Closed','Lukket'):row.von+'–'+row.bis}</td></tr>`).join('\n')}</tbody></table>`
  const vorab=`<aside class="schritte" aria-label="${t('Before you drive','Inden kørslen')}"><a href="buchen.html">${t('Choose a fixed start time','Vælg en fast starttid')}</a><a href="registrierung.html">${t('Register before you arrive','Registrér dig inden ankomst')}</a><span><b>Check-in</b> ${t('20 min before your start · 30 min for group races','20 min. før start · 30 min. ved gruppeløb')}</span></aside>`
  const bilder=Object.fromEntries(Object.entries(de.bilder).map(([id,[w,h]])=>[id,[w,h,t(...alt[id])]]))
  const photo=(id,typ)=>de.photo(id,typ,bilder)
  const fragen=haube=>fragenInternational(lang,haube,tel)
  return {ort,start,tel,anrufen,route,adresse:de.adresse,profil,zeiten,vorab,bilder,photo,fragen}
}
