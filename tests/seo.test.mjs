import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import test from 'node:test'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {ort,bilder} from '../src/standort.mjs'
import {pfad,indexierbar} from '../src/seo.mjs'

const {produkte}=createRequire(import.meta.url)('../docs/daten.js')
const read=file=>fs.readFileSync(file,'utf8')
const ids=fs.readdirSync('docs').filter(file=>file.endsWith('.html')).map(f=>f.slice(0,-5))
const schema=html=>JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])['@graph']
const file=id=>'docs/'+id+'.html'
const plain=s=>s.replace(/<[^>]+>/g,'').replaceAll('&amp;','&')
const location=html=>schema(html).find(node=>node['@type']==='SportsActivityLocation')
const dist='dist/nordseering'
const testRoot='https://marvin2702.github.io/nordseering-website/'

test('Standort und Saison auf allen Seiten, Öffnungszeiten sichtbar und maschinenlesbar',()=>{
  const visit=read(file('besuch'))
  assert.match(visit,/<table class="zeiten">/)
  for(const label of ['01.04.2027','Ruhetag','14:00–18:00 Uhr','11:00–18:00 Uhr','Heide-West','B 203','Hafen','Google Maps'])assert.ok(visit.split('<body>')[1].includes(label))
  for(const id of ids){
    const html=read(file(id)), entity=location(html)
    assert.equal(entity.telephone,'+4948349628962')
    assert.deepEqual([entity.name,entity.address.streetAddress,entity.address.postalCode,entity.address.addressLocality],['Nordseering Büsum','Segeltörn 1','25761','Büsum'])
    assert.equal(entity.url,ort.web)
    assert.equal(entity.geo.latitude,54.1271133)
    assert.equal(entity.geo.longitude,8.8714104)
    assert.match(html,/<footer>[\s\S]*Nordseering Büsum[\s\S]*Segeltörn 1 · 25761 Büsum[\s\S]*tel:\+4948349628962/)
    assert.deepEqual([...new Set([...html.matchAll(/href="tel:([^"]+)"/g)].map(m=>m[1]))],[entity.telephone])
    assert.doesNotMatch(html,/einzige Outdoor-Kartbahn|Mindestalter bitte|Altersgrenze vorab|ab 14 Jahren|ab 15 Jahren/i)
    assert.deepEqual(entity.openingHoursSpecification.map(s=>[s.dayOfWeek.length,s.opens,s.closes,s.validFrom,s.validThrough]),[
      [1,'00:00','00:00','2027-04-01',undefined],
      [4,'14:00','18:00','2027-04-01',undefined],
      [2,'11:00','18:00','2027-04-01',undefined]])
  }
})

test('Angebotspreise passen zu sichtbaren Karten. Keine erfundene Dauer oder Verfügbarkeit.',()=>{
  const html=read(file('preise')), offers=location(html).makesOffer
  assert.equal(offers.length,11)
  assert.equal(location(read(file('familie'))).makesOffer.length,3)
  for(const p of produkte){
    const o=offers.find(item=>item.url.endsWith('#'+p.id))
    if(p.preis===null){assert.equal(o,undefined);continue}
    const card=html.split('data-id="'+p.id+'">')[1].split('</article>')[0]
    assert.ok(card.includes(p.preis+' €')&&card.includes(p.dauer))
    assert.equal(o['@type'],'Offer')
    assert.equal(o.price,p.preis)
    assert.equal(o.priceCurrency,'EUR')
    assert.equal(o.availability,undefined)
    assert.ok(o.description.includes(p.dauer))
    if(p.alter)assert.equal(o.itemOffered.audience.suggestedMinAge,p.alter)
    assert.equal(o.eligibleDuration,undefined)
    if(p.minuten&&!p.karte)assert.equal(o.includesObject.amountOfThisGood,p.minuten)
    if(p.runden){
      assert.equal(o.includesObject.amountOfThisGood,p.runden)
      assert.match(o.includesObject.unitText,/Runden/)
    }
    if(p.maxMin)assert.ok(o.description.includes(p.maxMin+' Min.'))
  }
  assert.match(html,/ab 16 Jahren und 160 cm/)
  assert.match(html,/ab 10 Jahren und 150 cm/)
  assert.match(html,/Ein Erwachsener am Steuer/)
})

test('Beide FAQ-Gruppen haben dieselben Fragen und Antworten wie das sichtbare HTML',()=>{
  for(const id of ['index','events']){
    const html=read(file(id))
    const faq=schema(html).find(n=>n['@type']==='FAQPage')
    assert.equal(faq.mainEntity.length,id==='index'?8:6)
    const body=plain(html.split('<body>')[1])
    for(const q of faq.mainEntity){
      assert.ok(body.includes(q.name)&&body.includes(q.acceptedAnswer.text),q.name)
      assert.equal(q.acceptedAnswer['@type'],'Answer')
    }
  }
})

test('Lokale Bilder, Alternativtexte und Social Cards mit absoluter Vorschauadresse',()=>{
  const images=new Set()
  for(const id of ids){
    const h=read(file(id))
    assert.ok(!h.includes('rel="canonical"'))
    for(const key of ['og:url','og:title','og:description','og:image','og:image:alt','twitter:card','twitter:title','twitter:description','twitter:image','twitter:image:alt']){
      const tag=h.match(new RegExp('<meta (?:name|property)="'+key+'" content="([^"]+)">'))
      assert.ok(tag,id+' '+key)
      if(key.endsWith(':image')){
        assert.ok(tag[1].startsWith(testRoot))
        assert.ok(fs.existsSync('docs/'+tag[1].slice(testRoot.length)))
      }
    }
    for(const [tag,n] of h.matchAll(/<img[^>]*src="media\/(\d+)\.webp"[^>]*>/g)){
      const [width,height,alt]=bilder[n]
      assert.ok(tag.includes(`width="${width}" height="${height}"`)&&tag.includes(`alt="${alt}"`))
      assert.ok(tag.includes('loading="lazy"')||tag.includes('fetchpriority="high"'))
      images.add(n)
    }
  }
  assert.equal(images.size,6)
  assert.equal(read('docs/stil.css').match(/@font-face/g).length,1)
  assert.ok(!fs.existsSync('docs/sitemap.xml'))
})

test('Domainentwurf hat eindeutige Canonicals, funktionierende interne Pfade und eine isolierte Sitemap',()=>{
  execFileSync(process.execPath,['src/site.mjs','--release'])
  const xml=read(dist+'/sitemap.xml')
  const urls=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
  assert.equal(urls.length,16)
  assert.equal(new Set(urls).size,urls.length)
  assert.ok(read(dist+'/robots.txt').includes('Sitemap: '+ort.web+'sitemap.xml'))
  for(const id of ids){
    const url=new URL(pfad(id),ort.web)
    const html=read(dist+url.pathname+'index.html')
    assert.doesNotMatch(html,/github\.io|127\.0\.0\.1/)
    assert.ok(html.includes("connect-src 'self'; form-action 'none'"))
    assert.ok(html.includes('rel="canonical" href="'+url.href+'"'))
    assert.ok(html.includes('property="og:url" content="'+url.href+'"'))
    assert.equal(urls.includes(url.href),indexierbar(id))
    assert.equal(html.includes('content="noindex,'),!indexierbar(id))
    for(const [_,link] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
      const path=new URL(link,url).pathname
      assert.ok(fs.existsSync(dist+path+(path.endsWith('/')?'index.html':'')),id+' → '+path)
    }
  }
  for(const name of ['berater.js','seite.js'])assert.doesNotMatch(read(dist+'/'+name),/[a-z]+\.html/)
})
