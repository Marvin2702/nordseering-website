import fs from 'node:fs'
import {createRequire} from 'node:module'

const {produkte}=createRequire(import.meta.url)('../docs/daten.js')
const eligible=produkte.filter(p=>p.regiondo&&p.preis!==null).map(p=>p.id)

// Nur Einbettungskennungen aus einer ausdrücklich freigegebenen Testumgebung.
// Keine Generierung aus Produktnummern und keine Aktivierung durch URL-Parameter.
export function testConfig(input){
  if(input?.testSystem!==true||!input.widgets||Object.keys(input).some(k=>!['testSystem','widgets'].includes(k)))throw Error('Bestätigung für das Regiondo-Testsystem fehlt')
  const ids=new Set()
  for(const [lang,map] of Object.entries(input.widgets)){
    if(!['de','en','da'].includes(lang)||!map||typeof map!=='object')throw Error('Sprache der Testmodule prüfen')
    for(const [key,value] of Object.entries(map)){
      if(!eligible.includes(key)||typeof value!=='string'||!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(value)||ids.has(value)||value==='0ff74860-711a-440d-9e8b-d291c9fe35e3')throw Error('Ungültige oder doppelte Testmodul-Zuordnung')
      ids.add(value)
    }
  }
  if(!ids.size)throw Error('Keine Testmodule vorhanden')
  return input.widgets
}

export function readTestConfig(){
  const file=process.argv.find(arg=>arg.startsWith('--regiondo-test='))
  return file?testConfig(JSON.parse(fs.readFileSync(file.slice('--regiondo-test='.length),'utf8'))):null
}

export function testPage(html,widgets){
  if(!widgets||!Object.keys(widgets).length)return html
  const mapping=JSON.stringify(widgets).replaceAll('"','&quot;')
  const policy=[
    "script-src 'self' https://widgets.regiondo.net/booking/v1/",
    "style-src 'self' 'unsafe-inline' https://widgets.regiondo.net https://shared-frontend-resources.prod.regiondo.net",
    "font-src 'self' https://shared-frontend-resources.prod.regiondo.net",
    "connect-src 'self' https://partner-widgets-editor-backend.prod.regiondo.net https://shopping-experience-api.prod.regiondo.net https://*.regiondo.de/widgets/booking/"
  ].join('; ')
  return html.replace("connect-src 'self'",policy)
    .replace('<script defer src="berater.js">','<script defer src="testkalender.js" data-widgets="'+mapping+'"></script>\n<script defer src="berater.js">')
}
