import {ort,bilder} from './standort.mjs'
import {createRequire} from 'node:module'
const {produkte,zeit}=createRequire(import.meta.url)('../docs/daten.js')
const testURL='https://marvin2702.github.io/nordseering-website/'
export const pfad=id=>id==='index'?'/':id==='eisbar'?'/bistro/eisbar/':'/'+id+'/'
export const indexierbar=id=>!['impressum','datenschutz','agb'].includes(id)
const text=s=>s.replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&nbsp;',' ').replace(/\s+/g,' ').trim()
const attr=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const social={index:11,preise:28,familie:7,bistro:3,eisbar:3,kartbahn:11,besuch:11,events:36,kindergeburtstag:7,buchen:28,registrierung:28}
function standort(image){
  return {
    '@type':'SportsActivityLocation','@id':ort.web+'#kartbahn',
    name:ort.name,url:ort.web,image,telephone:ort.telefon,hasMap:ort.karte,
    address:{'@type':'PostalAddress',streetAddress:ort.haus,postalCode:ort.plz,addressLocality:ort.stadt,addressRegion:'Schleswig-Holstein',addressCountry:'DE'},
    geo:{'@type':'GeoCoordinates',latitude:ort.latitude,longitude:ort.longitude},
    openingHoursSpecification:ort.woche.map(row=>({
      '@type':'OpeningHoursSpecification',validFrom:ort.start,
      dayOfWeek:row.tage.map(day=>'https://schema.org/'+day),opens:row.von,closes:row.bis
    }))
  }
}
function offer(p,url,provider){
  const basis=p.karte?'je Karte':p.id==='twin'?'je Fahrt':'je Fahrer'
  const desc=[p.dauer,zeit(p),p.info,p.inklusive,p.hinweis].join(' · ')
  const service={'@type':'Service','@id':url+'#leistung-'+p.id,name:p.name,description:desc,provider}
  const out={
    '@type':'Offer','@id':url+'#angebot-'+p.id,url:url+'#'+p.id,name:p.name,
    price:p.preis,priceCurrency:'EUR',description:`Richtpreis ${basis} ohne Extras. ${desc}`,
    itemOffered:service,seller:provider
  }
  if(p.alter){
    service.audience={'@type':'PeopleAudience',suggestedMinAge:p.alter,
      audienceType:p.id==='twin'?'Mitfahrende Kinder mit einem Erwachsenen am Steuer':'Fahrer ab '+p.alter+' Jahren und '+p.groesse+' cm'}
    if(p.id==='twin')service.audience.suggestedMaxAge=10
  }
  // Umfang der Leistung, unabhängig von der Gültigkeitsdauer des Angebots.
  out.includesObject={
    '@type':'TypeAndQuantityNode',typeOfGood:{'@id':service['@id']},
    amountOfThisGood:p.karte?10:p.runden||p.minuten,
    unitText:p.karte?'Fahrten à 15 Minuten':p.runden?'Runden inkl. Training und Qualifikation':'Minuten'
  }
  if(p.minuten&&!p.karte)out.includesObject.unitCode='MIN'
  if(p.min>1)out.eligibleQuantity={'@type':'QuantitativeValue',minValue:p.min,unitText:'Fahrer'}
  return out
}
function questions(main){
  return [...main.matchAll(/<details>\s*<summary>(.*?)<\/summary>\s*<p>(.*?)<\/p>\s*<\/details>/gs)]
    .map(([,q,a])=>({'@type':'Question',name:text(q),acceptedAnswer:{'@type':'Answer',text:text(a)}}))
}
export function metadata(id,title,description,main,release){
  const base=release?ort.web:testURL
  const urlFor=key=>new URL(release?pfad(key):key==='index'?'':key+'.html',base).href
  const url=urlFor(id), photo=social[id]||39
  const image=base+'media/'+photo+'.webp'
  const [width,height,alt]=bilder[photo]
  const location=standort(base+'media/11.webp'),provider={'@id':location['@id']}
  const graph=[location]
  const page={'@type':'WebPage','@id':url+'#seite',url,name:text(title),inLanguage:'de-DE',about:provider,description:text(description)}
  if(id==='preise'||id==='familie'){
    const list=produkte.filter(p=>p.preis!==null&&(id==='preise'||['einzel','junior','twin'].includes(p.id)))
    location.makesOffer=list.map(p=>offer(p,urlFor('preise'),provider))
  }
  if(id==='events')graph.push({'@type':'Service',name:'Firmenevent auf der Kartbahn in Büsum',
    serviceType:'Betriebsausflug mit Kartrennen',areaServed:['Büsum','Schleswig-Holstein','Norddeutschland'],provider,url})
  if(id==='index'||id==='events'){
    page['@type']='FAQPage'
    page.mainEntity=questions(main)
  }
  graph.push(page)
  const json=JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
  const og={
    'og:site_name':ort.name,'og:type':'website','og:locale':'de_DE','og:url':url,
    'og:title':text(title),'og:description':text(description),'og:image':image,'og:image:alt':alt,
    'og:image:type':'image/webp','og:image:width':width,'og:image:height':height,
    'twitter:card':'summary_large_image','twitter:title':text(title),'twitter:description':text(description),
    'twitter:image':image,'twitter:image:alt':alt
  }
  const tags=Object.entries(og).map(([k,v])=>`<meta ${k.startsWith('og:')?'property':'name'}="${k}" content="${attr(String(v))}">`)
  if(release)tags.unshift(`<link rel="canonical" href="${url}">`)
  tags.unshift(`<meta content="${release?(indexierbar(id)?'index,follow,max-image-preview:large':'noindex,follow'):'noindex,nofollow'}" name="robots">`)
  return tags.join('\n')+`\n<script type="application/ld+json">${json}</script>`
}
export function sitemap(ids){
  const urls=ids.filter(indexierbar).map(id=>`  <url><loc>${new URL(pfad(id),ort.web).href}</loc></url>`)
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`
}
export const robots=`User-agent: *
Allow: /
Sitemap: ${ort.web}sitemap.xml
`
