import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {createRequire} from 'node:module'
const {produkte,byId,number,gesamt,filter,forLanguage}=createRequire(import.meta.url)('../docs/daten.js')
const matches=criteria=>filter(criteria).filter(r=>!r.reason).map(r=>r.p.id)

test('Preise, Filter, Voraussetzungen und Übergabe an den Anbieter bleiben in allen Sprachen gleich',()=>{
  const ids=p=>[p.id,p.typ,p.preis,p.regiondo,p.alter,p.bisAlter,p.groesse,p.maxKg,p.min,p.max,p.minuten,p.teile,p.maxMin]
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

test('Alter und Größe sind beim Selbstfahren gemeinsam erforderlich. Twin prüft nur das Mitfahreralter.',()=>{
  for(const lang of ['de','en','da']){
    const {eignung}=forLanguage(lang)
    for(const [id,alter,cm] of [['einzel',16,160],['junior',10,150]]){
      for(const a of [alter-1,alter,alter+1]){
        for(const g of [cm-1,cm,cm+1]){
          assert.equal(eignung(id,a,g),a>=alter&&g>=cm)
          assert.equal(eignung(id,String(a),String(g)),a>=alter&&g>=cm)
        }
      }
      assert.equal(eignung(id,alter-1),false)
      assert.equal(eignung(id,null,cm-1),false)
      for(const invalid of [undefined,null,'',' ',false,'+20','18a','1e2',-1,16.2,Infinity,NaN,999,[170],{},Symbol()]){
        assert.equal(eignung(id,invalid,cm),null)
        assert.equal(eignung(id,alter,invalid),null)
        assert.equal(eignung('twin',invalid,cm),null)
      }
    }
    for(const a of [0,2,3,4,9,10,11]){
      assert.equal(eignung('twin',a),a>=3&&a<=10)
      assert.equal(eignung('twin',String(a),160),a>=3&&a<=10)
    }
    for(const id of ['bahn-30','bahn-45','bahn-60','event','unbekannt',null])assert.equal(eignung(id,21,175),null)
  }
})

test('Preisvergleich ohne Neukauf und mit je einer neuen Sturmhaube für alle Fahrer',()=>{
  const faelle=[
    ['einzel',1,22,26],['junior',1,22,26],['twin',1,29,null],
    ['top-25',10,460,500],['top-35',10,560,600],['top-45',8,528,560],['top-55',10,760,800],
    ['bahn-30',7,322,350],['bahn-45',10,620,660],['bahn-60',10,null,null],
    ['karte-junior',1,210,null],['karte-9',1,210,null],['event',15,null,null]
  ]
  for(const lang of ['de','en','da']){
    const data=forLanguage(lang)
    for(const [id,n,basis,mitHauben] of faelle){
      const p=data.byId(id)
      assert.equal(data.grundpreis(p,n),basis)
      assert.equal(data.gesamt(p,n,0),basis)
      assert.equal(data.gesamt(p,n,n),mitHauben)
    }
    for(const [id,min] of [['top-25',10],['top-35',10],['top-45',8],['top-55',8],['bahn-30',7],['bahn-45',7],['bahn-60',10]]){
      for(const n of [min-1,min,min+1,9,10,11]){
        const row=data.filter({anzahl:n}).find(r=>r.p.id===id)
        assert.equal(!row.reason,n>=min&&n<=10)
        if(row.reason)assert.equal(data.gesamt(row.p,n,0),null)
      }
    }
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
