import {ort} from './standort.mjs'
import {lokal} from './lokal.mjs'
import {createRequire} from 'node:module'

const daten=createRequire(import.meta.url)('../docs/daten.js')
const testURL='https://marvin2702.github.io/nordseering-website/'
export const sprachen=['de','en','da']
const locale={de:'de-DE',en:'en-GB',da:'da-DK'}
const slugs={
  en:{
    preise:'prices',familie:'children',events:'corporate-events',besuch:'plan-your-visit',
    registrierung:'driver-registration',buchen:'book',beratung:'find-a-session',
    aktuelles:'track-updates',kartbahn:'track',kontakt:'contact',gutscheine:'gift-vouchers',
    kindergeburtstag:'childrens-birthdays',bistro:'bistro',eisbar:'bistro/ice-cream',
    jobs:'jobs',impressum:'legal-notice',datenschutz:'privacy',agb:'booking-terms'
  },
  da:{
    preise:'priser',familie:'boern',events:'firmaarrangementer',besuch:'planlaeg-besoeget',
    registrierung:'foererregistrering',buchen:'book',beratung:'find-en-tur',
    aktuelles:'nyt',kartbahn:'gokartbane',kontakt:'kontakt',gutscheine:'gavekort',
    kindergeburtstag:'boernefoedselsdag',bistro:'bistro',eisbar:'bistro/isbar',
    jobs:'job',impressum:'virksomhedsoplysninger',datenschutz:'privatlivspolitik',agb:'bookingbetingelser'
  }
}
function prefix(lang){
  if(!sprachen.includes(lang))throw Error('Unbekannte Sprache '+lang)
  return lang==='de'?'':lang+'/'
}
export function pfad(id,lang='de'){
  const root='/'+prefix(lang)
  if(id==='index')return root
  const slug=lang==='de'?(id==='eisbar'?'bistro/eisbar':id):slugs[lang][id]
  if(!slug)throw Error('Fehlender Pfad '+lang+'/'+id)
  return root+slug+'/'
}
function urlFor(id,lang,release){
  if(release)return new URL(pfad(id,lang),ort.web).href
  return testURL+prefix(lang)+(id==='index'?'':id+'.html')
}
function alternates(id,release){
  return [...sprachen,'x-default'].map(lang=>[lang,urlFor(id,lang==='x-default'?'de':lang,release)])
}
export const indexierbar=id=>!['impressum','datenschutz','agb'].includes(id)
const text=s=>s.replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&nbsp;',' ').replace(/\s+/g,' ').trim()
const attr=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const social={index:11,preise:28,familie:7,bistro:3,eisbar:3,kartbahn:11,besuch:11,events:36,kindergeburtstag:7,buchen:28,registrierung:28}
function standort(image,base){
  return {
    '@type':'SportsActivityLocation','@id':base+'#kartbahn',
    name:ort.name,url:base,image,telephone:ort.telefon,hasMap:ort.karte,
    address:{'@type':'PostalAddress',streetAddress:ort.haus,postalCode:ort.plz,addressLocality:ort.stadt,addressRegion:'Schleswig-Holstein',addressCountry:'DE'},
    geo:{'@type':'GeoCoordinates',latitude:ort.latitude,longitude:ort.longitude},
    openingHoursSpecification:ort.woche.map(row=>({
      '@type':'OpeningHoursSpecification',validFrom:ort.start,
      dayOfWeek:row.tage.map(day=>'https://schema.org/'+day),opens:row.von,closes:row.bis
    }))
  }
}
const copy={
  de:{
    basis:['je Karte','je Fahrt','je Fahrer'],price:basis=>`Richtpreis ${basis} ohne Extras.`,
    twin:'Mitfahrende Kinder mit einem Erwachsenen am Steuer',driver:p=>`Fahrer ab ${p.alter} Jahren und ${p.groesse} cm`,
    units:['Fahrten à 15 Minuten','Runden inkl. Training und Qualifikation','Minuten'],drivers:'Fahrer',
    event:'Firmenevent auf der Kartbahn in Büsum',service:'Betriebsausflug mit Kartrennen',area:'Norddeutschland'
  },
  en:{
    basis:['per pass','per session','per driver'],price:basis=>`Guide price ${basis}, excluding extras.`,
    twin:'Child passengers with an adult driving',driver:p=>`Drivers aged ${p.alter} or over and at least ${p.groesse} cm tall`,
    units:['15-minute sessions','laps including practice and qualifying','minutes'],drivers:'drivers',
    event:'Corporate events at the karting track in Büsum',service:'Company outing with kart racing',area:'Northern Germany'
  },
  da:{
    basis:['pr. kort','pr. tur','pr. kører'],price:basis=>`Vejledende pris ${basis} uden tilkøb.`,
    twin:'Børn som passagerer med en voksen ved rattet',driver:p=>`Kørere på mindst ${p.alter} år med en højde på mindst ${p.groesse} cm`,
    units:['ture på 15 minutter','omgange inklusive træning og kvalifikation','minutter'],drivers:'kørere',
    event:'Firmaarrangementer på gokartbanen i Büsum',service:'Firmaudflugt med gokartløb',area:'Nordtyskland'
  }
}
function offer(p,url,provider,labels,zeit){
  const basis=labels.basis[p.karte?0:p.id==='twin'?1:2]
  const desc=[p.dauer,zeit(p),p.info,p.inklusive,p.hinweis].join(' · ')
  const service={'@type':'Service','@id':url+'#leistung-'+p.id,name:p.name,description:desc,provider}
  const out={
    '@type':'Offer','@id':url+'#angebot-'+p.id,url:url+'#'+p.id,name:p.name,
    price:p.preis,priceCurrency:'EUR',description:labels.price(basis)+' '+desc,
    itemOffered:service,seller:provider
  }
  if(p.alter){
    service.audience={'@type':'PeopleAudience',suggestedMinAge:p.alter,
      audienceType:p.id==='twin'?labels.twin:labels.driver(p)}
    if(p.id==='twin')service.audience.suggestedMaxAge=10
  }
  // Umfang der Leistung, unabhängig von der Gültigkeitsdauer des Angebots.
  out.includesObject={
    '@type':'TypeAndQuantityNode',typeOfGood:{'@id':service['@id']},
    amountOfThisGood:p.karte?10:p.runden||p.minuten,
    unitText:labels.units[p.karte?0:p.runden?1:2]
  }
  if(p.minuten&&!p.karte)out.includesObject.unitCode='MIN'
  if(p.min>1)out.eligibleQuantity={'@type':'QuantitativeValue',minValue:p.min,unitText:labels.drivers}
  return out
}
function questions(main){
  return [...main.matchAll(/<details>\s*<summary>(.*?)<\/summary>\s*<p>(.*?)<\/p>\s*<\/details>/gs)]
    .map(([,q,a])=>({'@type':'Question',name:text(q),acceptedAnswer:{'@type':'Answer',text:text(a)}}))
}
export function metadata(id,title,description,main,release,lang='de'){
  const base=release?ort.web:testURL
  const url=urlFor(id,lang,release), photo=social[id]||39
  const {bilder}=lokal(lang)
  const {produkte,zeit}=daten.forLanguage(lang)
  const labels=copy[lang]
  const image=base+'media/'+photo+'.webp'
  const [width,height,alt]=bilder[photo]
  const location=standort(base+'media/11.webp',base),provider={'@id':location['@id']}
  const graph=[location]
  const page={'@type':'WebPage','@id':url+'#seite',url,name:text(title),inLanguage:locale[lang],about:provider,description:text(description)}
  if(id==='preise'||id==='familie'){
    const list=produkte.filter(p=>p.preis!==null&&(id==='preise'||['einzel','junior','twin'].includes(p.id)))
    location.makesOffer=list.map(p=>offer(p,urlFor('preise',lang,release),provider,labels,zeit))
  }
  if(id==='events')graph.push({'@type':'Service',name:labels.event,
    serviceType:labels.service,areaServed:['Büsum','Schleswig-Holstein',labels.area],provider,url})
  if(id==='index'||id==='events'){
    page['@type']='FAQPage'
    page.mainEntity=questions(main)
  }
  graph.push(page)
  const json=JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
  const og={
    'og:site_name':ort.name,'og:type':'website','og:locale':locale[lang].replace('-','_'),'og:url':url,
    'og:title':text(title),'og:description':text(description),'og:image':image,'og:image:alt':alt,
    'og:image:type':'image/webp','og:image:width':width,'og:image:height':height,
    'twitter:card':'summary_large_image','twitter:title':text(title),'twitter:description':text(description),
    'twitter:image':image,'twitter:image:alt':alt
  }
  const tags=Object.entries(og).map(([k,v])=>`<meta ${k.startsWith('og:')?'property':'name'}="${k}" content="${attr(String(v))}">`)
  for(const [code,href] of alternates(id,release)){
    tags.push(`<link rel="alternate" hreflang="${code}" href="${href}">`)
  }
  for(const code of sprachen.filter(code=>code!==lang)){
    tags.push(`<meta property="og:locale:alternate" content="${locale[code].replace('-','_')}">`)
  }
  if(release)tags.unshift(`<link rel="canonical" href="${url}">`)
  tags.unshift(`<meta content="${release?(indexierbar(id)?'index,follow,max-image-preview:large':'noindex,follow'):'noindex,nofollow'}" name="robots">`)
  return tags.join('\n')+`\n<script type="application/ld+json">${json}</script>`
}
export function sitemap(ids){
  const urls=ids.filter(indexierbar).flatMap(id=>{
    const links=alternates(id,true).map(([code,href])=>
      `    <xhtml:link rel="alternate" hreflang="${code}" href="${href}"/>`).join('\n')
    return sprachen.map(lang=>`  <url>
    <loc>${urlFor(id,lang,true)}</loc>
${links}
  </url>`)
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
}
export const robots=`User-agent: *
Allow: /
Sitemap: ${ort.web}sitemap.xml
`
