import assert from 'node:assert/strict'
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createRequire} from 'node:module'
import test from 'node:test'

const read=file=>fs.readFileSync(file,'utf8')
const {produkte}=createRequire(import.meta.url)('../docs/daten.js')

test('Beide Ansichten laden dieselben Produktkennungen vor dem Adapter',()=>{
  const data=read('docs/regiondo/produkte.js')
  const ids=[...data.matchAll(/\['(\d+)','[^']+'\]/g)].map(([,id])=>id)
  assert.deepEqual(ids.sort(),produkte.map(p=>p.regiondo).filter(Boolean).sort())
  for(const [file,adapter] of [['docs/regiondo/index.html','anzeige.js'],['src/termin.html','termin.js']]){
    const html=read(file)
    const scripts=[...html.matchAll(/<script defer src="([^"]+)"/g)].map(([,src])=>src)
    assert.deepEqual(scripts,['produkte.js',adapter])
    assert.ok(html.indexOf(adapter)<html.indexOf('</head>'))
    assert.ok(html.includes("form-action 'none'"))
  }
})

test('Der eingebettete Terminbereich ist ein getrennter lokaler Build',()=>{
  execFileSync(process.execPath,['src/site.mjs','--release','--regiondo-katalog'])
  const root='dist/regiondo-katalog/'
  for(const [dir,route] of [['','buchen'],['en/','book'],['da/','book']]){
    const page=read(root+dir+route+'/index.html')
    assert.match(page,/name="robots"/)
    assert.ok(page.includes('noindex,nofollow'))
    assert.ok(page.includes('src="/'+dir+'buchung.js" data-termine="katalog"'))
    assert.ok(read(root+dir+'buchung.js').includes("'/regiondo/index.html'"))
    assert.doesNotMatch(read('docs/'+dir+'buchen.html'),/data-termine=|termin\.html|testkalender\.js/)
  }
  assert.ok(!fs.existsSync('docs/regiondo/termin.html'))
  assert.match(read(root+'robots.txt'),/Disallow: \//)
  for(const file of ['termin.html','termin.js','produkte.js'])assert.ok(fs.existsSync(root+'regiondo/'+file))
})
