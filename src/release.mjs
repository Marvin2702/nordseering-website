import fs from 'node:fs'
import {pfad,robots,sitemap,sprachen} from './seo.mjs'
import {ort} from './standort.mjs'
import {readTestConfig,testPage} from './regiondo-test.mjs'

// Nur eine lokale Ausgabe. Keine Verbindung zu einem Webserver, GitHub Pages oder Buchungsdienst.
const modules=process.argv.includes('--release')?readTestConfig():null
const katalog=process.argv.includes('--regiondo-katalog')
if(katalog&&modules)throw Error('Katalog und Testwidgets getrennt erzeugen')
const dir=new URL(katalog?'../dist/regiondo-katalog/':modules?'../dist/regiondo-test/':'../dist/nordseering/',import.meta.url)
const docs=new URL('../docs/',import.meta.url)
function write(path,content){
  const file=new URL(path,dir)
  fs.mkdirSync(new URL('.',file),{recursive:true})
  fs.writeFileSync(file,content)
}
// Relative Seitenziele in HTML und im jeweiligen Auswahlskript einschließlich
// vorhandener Parameter und Fragmente übernehmen. Sprachlinks sind bereits absolut.
function paths(content,ids,lang){
  return content.replace(/(["'`])([a-z]+)\.html(?=["'`?#])/g,
    (match,quote,id)=>ids.includes(id)?quote+pfad(id,lang):match)
}
const localized=['seite.js','berater.js','buchung.js']
const shared=['daten.js','sprache.js','stil.css','event.css']
export function release(files){
  const ids=Object.keys(files.de)
  for(const lang of sprachen){
    const pages=files[lang]
    if(!pages||Object.keys(pages).length!==ids.length||ids.some(id=>!pages[id])){
      throw Error('Seiten fehlen für '+lang)
    }
    const root=pfad('index',lang)
    for(const [id,body] of Object.entries(pages)){
      let source=modules&&id==='buchen'?testPage(body,modules[lang]):body
      if(katalog&&id==='buchen')source=source.replace('<script defer src="buchung.js">','<script defer src="buchung.js" data-termine="katalog">')
      const html=paths(modules||katalog?source.replace(/<meta content="(?:no)?index,[^"]*" name="robots">/,'<meta content="noindex,nofollow" name="robots">'):source,ids,lang)
        .replace(/((?:href|src)=")([a-z-]+\.(?:js|css))"/g,
          (_,start,file)=>start+(localized.includes(file)?root:'/')+file+'"')
        .replace(/((?:href|src|srcset)="|, )media\//g,'$1/media/')
      write(pfad(id,lang).slice(1)+'index.html',html)
    }
    for(const name of localized){
      const content=fs.readFileSync(new URL(name,docs),'utf8')
      write(root.slice(1)+name,paths(content,ids,lang).replace("'regiondo/index.html'","'/regiondo/index.html'"))
    }
  }
  for(const name of shared)write(name,fs.readFileSync(new URL(name,docs)))
  for(const name of fs.readdirSync(new URL('media/',docs))){
    if(!/^((3|7|11|28|36|39)(-klein)?\.webp|archivo\.woff2|LIZENZ-archivo\.txt)$/.test(name))continue
    write('media/'+name,fs.readFileSync(new URL('media/'+name,docs)))
  }
  for(const name of ['regiondo/index.html','regiondo/produkte.js','regiondo/anzeige.js'])write(name,fs.readFileSync(new URL(name,docs)))
  if(katalog){
    for(const name of ['termin.html','termin.js'])write('regiondo/'+name,fs.readFileSync(new URL(name,import.meta.url)))
    write('robots.txt','User-agent: *\nDisallow: /\n')
    console.log('Lokaler Katalog in dist/regiondo-katalog/. Kein Upload.')
    return
  }
  if(modules){
    write('testkalender.js',fs.readFileSync(new URL('./testkalender.js',import.meta.url)))
    write('robots.txt','User-agent: *\nDisallow: /\n')
    console.log('Separater Teststand in dist/regiondo-test/. Keine Veröffentlichung.')
    return
  }
  write('sitemap.xml',sitemap(ids))
  write('robots.txt',robots)
  console.log(`Lokaler Domainentwurf für ${ort.web} in dist/nordseering/. Kein Upload.`)
}
