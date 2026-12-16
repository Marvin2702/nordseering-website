import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {createRequire} from 'node:module'
const {produkte,byId,number,gesamt,filter}=createRequire(import.meta.url)('../docs/daten.js')
const matches=criteria=>filter(criteria).filter(r=>!r.reason).map(r=>r.p.id)

test('Preise, Filter, Voraussetzungen und Übergabe an den Anbieter bleiben in allen Sprachen gleich',()=>{
  const {forLanguage}=createRequire(import.meta.url)('../docs/daten.js')
  const ids=p=>[p.id,p.typ,p.preis,p.regiondo,p.alter,p.groesse,p.min,p.max,p.minuten,p.teile,p.maxMin]
  for(const lang of ['en','da']){
    const data=forLanguage(lang)
    assert.deepEqual(data.produkte.map(ids),produkte.map(ids))
    for(const criteria of [{anzahl:10,typ:'rennen'},{anzahl:8,exklusiv:true},{anzahl:2,budget:24},{typ:'kinder'},{dauer:'runden'},{dauer:'30'}]){
      const rows=data.filter(criteria)
      assert.deepEqual(rows.filter(r=>!r.reason).map(r=>r.p.id),matches(criteria))
      assert.ok(rows.every(r=>!r.reason||!filter(criteria).some(de=>de.reason===r.reason)))
    }
    assert.equal(data.euro(data.gesamt(data.byId('top-25'),10,4)),lang==='en'?'€476':'476 €')
    assert.equal(data.euro(null),lang==='en'?'On request':'På forespørgsel')
  }
})

test('Jedes Paket hat genau eine Karte. Runden und Regiondo-Zuordnung sind eindeutig.',()=>{
  const html=fs.readFileSync('docs/preise.html','utf8')
  assert.equal(new Set(produkte.map(p=>p.id)).size,13)
  assert.deepEqual([...html.matchAll(/data-id="([^"]+)"/g)].map(m=>m[1]),produkte.map(p=>p.id))
  assert.equal(new Set(produkte.map(p=>p.regiondo).filter(Boolean)).size,8)
  for(const p of produkte.filter(p=>p.runden))assert.equal(p.runden,p.teile.reduce((a,b)=>a+b))
})

test('Gesamtkosten ohne falsche Annahmen zu unbekannten Preisen oder Gruppengrößen',()=>{
  const top=byId('top-25')
  assert.equal(gesamt(top,10,0),460)
  assert.equal(gesamt(top,10,3),472)
  assert.equal(gesamt(top,10,10),500)
  for(const [n,e] of [[11,2],[9,0],[10,11],[10,-1],[10,0.5]])assert.equal(gesamt(top,n,e),null)
  assert.equal(gesamt(byId('bahn-60'),10,0),null)
  assert.equal(gesamt(byId('einzel'),1,1),26)
  assert.equal(gesamt(byId('twin'),1,1),null)
  for(const s of ['0','+1','1.2','10.5','-1','1e1','<script>','1000'])assert.equal(number(s,1,999,null),null)
})

test('Passende Angebote stehen vor ausgegrauten. Runden sind keine Minuten.',()=>{
  assert.deepEqual(matches({anzahl:10,exklusiv:true,typ:'rennen'}),['top-25','top-35','top-45','top-55'])
  assert.deepEqual(matches({anzahl:8,typ:'rennen',sort:'runden'}),['top-55','top-45'])
  assert.deepEqual(matches({anzahl:9,exklusiv:true}),['event'])
  assert.deepEqual(matches({anzahl:11}),['event'])
  assert.deepEqual(matches({anzahl:10,dauer:'45'}),['bahn-45'])
  assert.deepEqual(matches({anzahl:10,budget:50}),['top-25','bahn-30','einzel'])
  assert.deepEqual(matches({anzahl:10,budget:25,exklusiv:true}),[])
  assert.deepEqual(matches({anzahl:3,budget:25}),['einzel'])
  assert.equal(gesamt(byId('einzel'),3,3),78)
  assert.deepEqual(matches({typ:'kinder',dauer:'15'}),['junior','twin'])
  for(const sort of ['passend','zeit','preis','runden']){
    const rows=filter({anzahl:10,exklusiv:true,sort})
    assert.equal(rows.length,13)
    assert.equal(rows.findIndex(r=>r.reason),8)
  }
})

test('Strukturierte Firmendaten decken sich mit dem sichtbaren Inhalt',()=>{
  const html=fs.readFileSync('docs/events.html','utf8')
  const json=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
  const service=json['@graph'].find(node=>node['@type']==='Service')
  const provider=json['@graph'].find(node=>node['@id']===service.provider['@id'])
  assert.equal(provider['@type'],'SportsActivityLocation')
  for(const value of [provider.telephone,provider.address.streetAddress,provider.address.postalCode,'500 €'])assert.ok(html.split('<body>')[1].includes(value))
  assert.ok(!html.includes('{tarif}'))
})
