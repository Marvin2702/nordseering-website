import fs from 'node:fs'
import {createRequire} from 'node:module'

const {produkte}=createRequire(import.meta.url)('../docs/daten.js')
const eligible=produkte.filter(p=>p.regiondo&&p.preis!==null).map(p=>p.id)

// Je Sprache und Angebot entweder die bisherige UUID oder ein einzelnes leeres
// <booking-widget widget-id="UUID"></booking-widget> mit optionalem Regiondo-Loader.
// Kein HTML aus der Eingabe gelangt auf die Seite. Der Loader bleibt in testkalender.js.
const widget=/^<booking-widget\s+widget-id\s*=\s*(["'])([\da-f-]{36})\1\s*>\s*<\/booking-widget\s*>([\s\S]*)$/i
const loader=/^<script\s+(?:type\s*=\s*(["'])text\/javascript\1\s+)?src\s*=\s*(["'])https:\/\/widgets\.regiondo\.net\/booking\/v1\/booking-widget\.min\.js\2\s*>\s*<\/script\s*>$/
const approved=new WeakSet()

function bookingId(value){
  if(typeof value!=='string')return null
  const text=value.trim()
  const tag=widget.exec(text)
  const rest=tag?.[3].trim()
  if(rest&&!loader.test(rest))return null
  const id=(tag?.[2]??text).toLowerCase()
  if(!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(id)||id==='0ff74860-711a-440d-9e8b-d291c9fe35e3')return null
  return id
}

// Nur Einbettungskennungen aus einer ausdrücklich freigegebenen Testumgebung.
// Keine Generierung aus Produktnummern und keine Aktivierung durch URL-Parameter.
export function testConfig(input){
  if(input?.testSystem!==true||!input.widgets||Object.keys(input).some(k=>!['testSystem','widgets'].includes(k)))throw Error('Bestätigung für das Regiondo-Testsystem fehlt')
  const ids=new Set(),result={}
  for(const [lang,map] of Object.entries(input.widgets)){
    if(!['de','en','da'].includes(lang)||!map||typeof map!=='object'||Array.isArray(map))throw Error('Sprache der Testmodule prüfen')
    const clean={}
    for(const [key,value] of Object.entries(map)){
      const id=bookingId(value)
      if(!eligible.includes(key)||!id||ids.has(id))throw Error('Ungültige oder doppelte Testmodul-Zuordnung')
      ids.add(id)
      clean[key]=id
    }
    result[lang]=Object.freeze(clean)
    approved.add(clean)
  }
  if(!ids.size)throw Error('Keine Testmodule vorhanden')
  return result
}

export function readTestConfig(){
  const file=process.argv.find(arg=>arg.startsWith('--regiondo-test='))
  return file?testConfig(JSON.parse(fs.readFileSync(file.slice('--regiondo-test='.length),'utf8'))):null
}

export function testPage(html,widgets){
  if(!widgets||!Object.keys(widgets).length)return html
  if(!approved.has(widgets))throw Error('Freigegebene Regiondo-Testzuordnung fehlt')
  const mapping=JSON.stringify(widgets).replaceAll('"','&quot;')
  const policy=[
    "script-src 'self' https://widgets.regiondo.net/booking/v1/",
    "style-src 'self' 'unsafe-inline' https://widgets.regiondo.net https://shared-frontend-resources.prod.regiondo.net",
    "font-src 'self' https://shared-frontend-resources.prod.regiondo.net",
    "connect-src 'self' https://partner-widgets-editor-backend.prod.regiondo.net https://shopping-experience-api.prod.regiondo.net https://*.regiondo.de/widgets/booking/"
  ].join('; ')
  return html.replace("connect-src 'self'",policy)
    .replace(/<script defer (?:blocking="render" )?src="berater\.js">/,'<script defer src="testkalender.js" data-widgets="'+mapping+'"></script>\n$&')
}
