import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import test from 'node:test'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {ort} from '../src/standort.mjs'
import {lokal} from '../src/lokal.mjs'
import {pfad,indexierbar,sprachen} from '../src/seo.mjs'

const daten=createRequire(import.meta.url)('../docs/daten.js')
const read=file=>fs.readFileSync(file,'utf8')
const ids=fs.readdirSync('docs').filter(file=>file.endsWith('.html')).map(f=>f.slice(0,-5))
const schema=html=>JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])['@graph']
const prefix=lang=>lang==='de'?'':lang+'/'
const file=(id,lang)=>'docs/'+prefix(lang)+id+'.html'
const plain=s=>s.replace(/<[^>]+>/g,'').replaceAll('&amp;','&').replaceAll('&nbsp;',' ').replace(/\s+/g,' ').trim()
const location=html=>schema(html).find(node=>node['@type']==='SportsActivityLocation')
const dist='dist/nordseering'
const testRoot='https://marvin2702.github.io/nordseering-website/'
const locales={de:'de-DE',en:'en-GB',da:'da-DK'}
const address=(id,lang,release)=>release
  ?new URL(pfad(id,lang),ort.web).href
  :testRoot+prefix(lang)+(id==='index'?'':id+'.html')

function checkAlternates(markup,id,release){
  const entries=[...markup.matchAll(/<(?:xhtml:)?link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\/?>/g)]
    .map(([,code,href])=>[code,href])
  assert.equal(entries.length,4,id)
  const expected=Object.fromEntries(sprachen.map(code=>[code,address(id,code,release)]))
  assert.deepEqual(Object.fromEntries(entries),{...expected,'x-default':expected.de},id)
}
function checkHead(html,id,lang,release){
  const head=html.split('</head>')[0]
  assert.ok(head.includes('<html lang="'+lang+'"'),id+' '+lang)
  checkAlternates(head,id,release)
  const url=address(id,lang,release)
  assert.ok(head.includes('property="og:url" content="'+url+'"'))
  assert.ok(head.includes('property="og:locale" content="'+locales[lang].replace('-','_')+'"'))
  assert.equal([...head.matchAll(/property="og:locale:alternate"/g)].length,2)
  const page=schema(html).find(n=>['WebPage','FAQPage'].includes(n['@type']))
  assert.equal(page.inLanguage,locales[lang])
  assert.equal(page.url,url)
  assert.ok(page.name&&page.description)
  assert.equal(page.name,plain(head.match(/<title>(.*?)<\/title>/)[1]))
  const canonical=[...head.matchAll(/<link rel="canonical" href="([^"]+)">/g)].map(m=>m[1])
  assert.deepEqual(canonical,release?[url]:[])
  const robots=release?(indexierbar(id)?'index,follow,max-image-preview:large':'noindex,follow'):'noindex,nofollow'
  assert.ok(head.includes('content="'+robots+'" name="robots"'))
}

test('Drei Sprachen mit eindeutigen URLs und gegenseitigen Sprachverweisen auf GitHub Pages',()=>{
  assert.deepEqual(sprachen,['de','en','da'])
  assert.equal(ids.length,19)
  assert.equal(pfad('index'),'/')
  assert.equal(pfad('preise'),'/preise/')
  assert.equal(pfad('preise','en'),'/en/prices/')
  assert.equal(pfad('preise','da'),'/da/priser/')
  assert.equal(new Set(sprachen.flatMap(lang=>ids.map(id=>pfad(id,lang)))).size,57)
  for(const id of ids){
    for(const lang of sprachen)checkHead(read(file(id,lang)),id,lang,false)
  }
})

for(const lang of sprachen){
  const {produkte,zeit,euro}=daten.forLanguage(lang)
  const {bilder,start}=lokal(lang)
  const page=id=>read(file(id,lang))
  test(lang+' · Standort, Saison und Öffnungszeiten sichtbar und maschinenlesbar',()=>{
    const visit=page('besuch').split('<body>')[1]
    assert.match(visit,/<table class="zeiten">/)
    const closed={de:'Ruhetag',en:'Closed',da:'Lukket'}
    for(const label of [start,closed[lang],'14:00–18:00','11:00–18:00','Heide-West','B 203','Google Maps']){
      assert.ok(visit.includes(label),label)
    }
    if(lang==='de')for(const label of ['01.04.2027','14:00–18:00 Uhr','11:00–18:00 Uhr','Hafen'])assert.ok(visit.includes(label))
    for(const id of ids){
      const html=page(id), entity=location(html)
      assert.equal(entity.telephone,'+4948349628962')
      assert.deepEqual([entity.name,entity.address.streetAddress,entity.address.postalCode,entity.address.addressLocality],['Nordseering Büsum','Segeltörn 1','25761','Büsum'])
      assert.equal(entity.url,testRoot)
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

  test(lang+' · Angebote, Beträge, Altersgrenzen und Fahrumfang stimmen mit der Auswahl überein',()=>{
    const html=page('preise'), offers=location(html).makesOffer
    assert.equal(offers.length,11)
    assert.equal(location(page('familie')).makesOffer.length,3)
    for(const p of produkte){
      const o=offers.find(item=>item.url.endsWith('#'+p.id))
      if(p.preis===null){assert.equal(o,undefined);continue}
      const card=html.split('data-id="'+p.id+'">')[1].split('</article>')[0]
      assert.ok(card.includes(euro(p.preis))&&card.includes(p.dauer),p.id)
      assert.equal(o['@type'],'Offer')
      assert.equal(o.url,address('preise',lang,false)+'#'+p.id)
      assert.equal(o.name,p.name)
      assert.equal(o.price,p.preis)
      assert.equal(o.priceCurrency,'EUR')
      assert.equal(o.availability,undefined)
      assert.ok(o.description.includes(p.dauer)&&o.description.includes(zeit(p)))
      if(p.alter)assert.equal(o.itemOffered.audience.suggestedMinAge,p.alter)
      assert.equal(o.eligibleDuration,undefined)
      if(p.minuten&&!p.karte)assert.equal(o.includesObject.amountOfThisGood,p.minuten)
      if(p.runden){
        assert.equal(o.includesObject.amountOfThisGood,p.runden)
        assert.ok(o.includesObject.unitText.includes({de:'Runden',en:'laps',da:'omgange'}[lang]))
      }
      if(p.maxMin)assert.ok(o.description.includes(p.maxMin+''))
    }
    if(lang==='de'){
      assert.match(html,/ab 16 Jahren und 160 cm/)
      assert.match(html,/ab 10 Jahren und 150 cm/)
      assert.match(html,/Ein Erwachsener am Steuer/)
    }
  })

  test(lang+' · Sichtbare Fragen und Antworten entsprechen den strukturierten Daten',()=>{
    for(const id of ['index','events']){
      const html=page(id)
      const faq=schema(html).find(n=>n['@type']==='FAQPage')
      assert.equal(faq.mainEntity.length,id==='index'?8:6)
      const body=plain(html.split('<body>')[1])
      for(const q of faq.mainEntity){
        assert.ok(body.includes(q.name)&&body.includes(q.acceptedAnswer.text),q.name)
        assert.equal(q.acceptedAnswer['@type'],'Answer')
      }
    }
    const service=schema(page('events')).find(n=>n['@type']==='Service')
    assert.ok(service.name.includes({de:'Firmenevent',en:'Corporate events',da:'Firmaarrangementer'}[lang]))
  })

  test(lang+' · Lokale Bilder, Alternativtexte und Social Cards mit absoluter Vorschauadresse',()=>{
    const images=new Set()
    for(const id of ids){
      const h=page(id)
      for(const key of ['og:url','og:title','og:description','og:image','og:image:alt','twitter:card','twitter:title','twitter:description','twitter:image','twitter:image:alt']){
        const tag=h.match(new RegExp('<meta (?:name|property)="'+key+'" content="([^"]+)">'))
        assert.ok(tag,id+' '+key)
        if(key.endsWith(':image')){
          assert.ok(tag[1].startsWith(testRoot+'media/'))
          assert.ok(fs.existsSync('docs/'+tag[1].slice(testRoot.length)))
          const number=tag[1].match(/\/(\d+)\.webp$/)[1]
          assert.ok(h.includes(key+':alt" content="'+bilder[number][2]+'"'))
        }
      }
      for(const [tag,n] of h.matchAll(/<img[^>]*src="(?:\.\.\/)?media\/(\d+)\.webp"[^>]*>/g)){
        const [width,height,alt]=bilder[n]
        assert.ok(tag.includes(`width="${width}" height="${height}"`)&&tag.includes(`alt="${alt}"`),id+' '+n)
        assert.ok(tag.includes('loading="lazy"')||tag.includes('fetchpriority="high"'))
        images.add(n)
      }
    }
    assert.equal(images.size,6)
    assert.equal(read('docs/stil.css').match(/@font-face/g).length,1)
    assert.ok(!fs.existsSync('docs/'+prefix(lang)+'sitemap.xml'))
  })
}

test('Lokale Domainausgabe mit 48 Sitemap-Einträgen, Sprachverweisen und internen Links',()=>{
  execFileSync(process.execPath,['src/site.mjs','--release'])
  const xml=read(dist+'/sitemap.xml')
  assert.ok(xml.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"'))
  const entries=[...xml.matchAll(/<url>\s*<loc>(.*?)<\/loc>([\s\S]*?)<\/url>/g)]
  const urls=new Map(entries.map(([,url,links])=>[url,links]))
  assert.equal(entries.length,48)
  assert.equal(urls.size,48)
  assert.ok(read(dist+'/robots.txt').includes('Sitemap: '+ort.web+'sitemap.xml'))
  for(const lang of sprachen){
    const root=pfad('index',lang)
    for(const id of ids){
      const url=new URL(pfad(id,lang),ort.web)
      const html=read(dist+url.pathname+'index.html')
      checkHead(html,id,lang,true)
      assert.doesNotMatch(html,/github\.io|127\.0\.0\.1/)
      assert.ok(html.includes("connect-src 'self'; form-action 'none'"))
      assert.equal(urls.has(url.href),indexierbar(id))
      if(indexierbar(id))checkAlternates(urls.get(url.href),id,true)
      assert.ok(html.includes('src="/sprache.js"'))
      assert.ok(html.includes('src="'+root+'seite.js"'))
      if(['buchen','beratung'].includes(id))assert.ok(html.includes('src="'+root+'berater.js"'))
      for(const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
        if(/^(?:https:|tel:|mailto:|data:|#)/.test(link))continue
        assert.ok(link.startsWith('/'),url.href+' → '+link)
        const path=new URL(link,url).pathname
        assert.ok(fs.existsSync(dist+path+(path.endsWith('/')?'index.html':'')),id+' → '+path)
      }
      for(const [,srcset] of html.matchAll(/srcset="([^"]+)"/g)){
        for(const candidate of srcset.split(',')){
          const path=candidate.trim().split(' ')[0]
          assert.ok(path.startsWith('/media/')&&fs.existsSync(dist+path),path)
        }
      }
    }
    for(const name of ['berater.js','seite.js']){
      const script=read(dist+root+name)
      assert.doesNotMatch(script,/[a-z]+\.html/)
      assert.ok(script.includes(pfad('events',lang)+'?anzahl='))
      assert.ok(script.includes(pfad('buchen',lang)+'?angebot='))
    }
  }
})
