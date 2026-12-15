import fs from 'node:fs'
import {pfad,robots,sitemap} from './seo.mjs'
import {ort} from './standort.mjs'

// Nur eine lokale Ausgabe. Keine Verbindung zu einem Webserver, GitHub Pages oder Buchungsdienst.
const dir=new URL('../dist/nordseering/',import.meta.url)
const docs=new URL('../docs/',import.meta.url)
function write(path,content){
  const file=new URL(path,dir)
  fs.mkdirSync(new URL('.',file),{recursive:true})
  fs.writeFileSync(file,content)
}
function paths(content,ids){
  return content.replace(/(["'])([a-z]+)\.html(?=["'?#])/g,(match,quote,id)=>ids.includes(id)?quote+pfad(id):match)
}
export function release(files){
  const ids=Object.keys(files)
  for(const [id,body] of Object.entries(files)){
    const html=paths(body,ids)
      .replace(/((?:href|src)=")(?=media\/|[a-z-]+\.(?:js|css)")/g,'$1/')
      .replaceAll('srcset="media/','srcset="/media/').replaceAll(', media/',', /media/')
    write(pfad(id).slice(1)+'index.html',html)
  }
  for(const name of ['daten.js','seite.js','berater.js','stil.css','event.css']){
    let content=fs.readFileSync(new URL(name,docs),'utf8')
    if(name.endsWith('.js'))content=paths(content,ids)
    write(name,content)
  }
  for(const name of fs.readdirSync(new URL('media/',docs))){
    if(!/^((3|7|11|28|36|39)(-klein)?\.webp|archivo\.woff2|LIZENZ-archivo\.txt)$/.test(name))continue
    write('media/'+name,fs.readFileSync(new URL('media/'+name,docs)))
  }
  write('sitemap.xml',sitemap(ids))
  write('robots.txt',robots)
  console.log(`Lokaler Domainentwurf für ${ort.web} in dist/nordseering/. Kein Upload.`)
}
