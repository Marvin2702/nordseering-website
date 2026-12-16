import assert from 'node:assert/strict'
import fs from 'node:fs'
import test from 'node:test'
import path from 'node:path'

const folder = 'docs'
const files = fs.readdirSync(folder, {recursive:true}).map(name => name.replaceAll('\\','/'))
const pages = files.filter(name => name.endsWith('.html'))
const read = file => fs.readFileSync(path.join(folder,file), 'utf8')
const base = new URL('https://example.org/nordseering-website/')

test('Kompakter Saisonstart, keine Indexierung oder Bestellfunktion', () => {
  assert.equal(pages.length,57)
  assert.ok(pages.includes('index.html'))
  assert.ok(!files.includes('CNAME'))
  for (const page of pages) {
    const html = read(page)
    const lang=page.includes('/')?page.split('/')[0]:'de'
    assert.ok(html.includes('<html lang="'+lang+'">'),page)
    const start={de:'Saisonstart 01.04.2027',en:'Opens 1 April 2027',da:'Åbner 1. april 2027'}
    assert.ok(html.match(/class="logo"[^>]*>.*?<small>(.*?)<\/small>/)?.[1]===start[lang],page)
    assert.doesNotMatch(html, /Lokale Vorschau|Testseite ·|Preisliste 20\d\d|target="_blank"/i, page)
    assert.match(html, /<meta [^>]*noindex[^>]*name="robots"/, page)
    assert.match(html, /form-action 'none'/, page)
    assert.match(html, /connect-src 'none'/, page)
    assert.doesNotMatch(html, /<iframe|<form[^>]*action=|<script[^>]*src="https?:|<input[^>]*type="(?:password|email)"/i, page)
    assert.equal(html.match(/<h1\b/g)?.length,1,page)
    if(page.endsWith('registrierung.html'))assert.ok(html.includes('frame-src https://registration.rc-timing.ch'))
    else assert.ok(html.includes("frame-src 'none'"))
  }
  assert.ok(read('buchen.html').includes('Kein Buchungsabschluss und keine Zahlung'))
  assert.ok(read('seite.js').includes("setAttribute('sandbox','allow-scripts allow-same-origin')"))
  assert.ok(read('seite.js').includes('frame.inert=true'))
  assert.ok(read('registrierung.html').includes('Eingaben und Absenden sind hier gesperrt'))
})

test('Jede Sprachwahl führt ohne JavaScript zur gleichen Seite. Normale interne Links bleiben in der gewählten Sprache.',()=>{
  const ids=pages.filter(file=>!file.includes('/'))
  assert.equal(ids.length,19)
  const langDir=lang=>lang==='de'?'':lang+'/'
  for(const name of ids){
    const titles=new Set()
    for(const lang of ['de','en','da']){
      const file=langDir(lang)+name
      const html=read(file)
      assert.doesNotMatch(html,/\bundefined\b|\bNaN\b|\$\{|£\{|�/,file)
      const menu=html.match(/<details class="sprache">([\s\S]*?)<\/details>/)?.[1]
      assert.ok(menu,file)
      const links=[...menu.matchAll(/<a hreflang="([a-z]+)" lang="([a-z]+)" href="([^"]+)"([^>]*)>/g)]
      assert.deepEqual(links.map(m=>m[1]).sort(),['da','de','en'])
      for(const [,code,target,href,attrs] of links){
        assert.equal(target,code)
        assert.equal(attrs.includes('aria-current="true"'),lang===code)
        assert.equal(new URL(href,new URL(file,base)).href,new URL(langDir(code)+name,base).href,file)
      }
      for(const [,href] of html.replace(menu,'').matchAll(/<a [^>]*href="([^"]+)"/g)){
        if(!/\.html(?:[?#]|$)/.test(href)||href.includes('://'))continue
        const path=new URL(href,new URL(file,base)).pathname.slice(base.pathname.length)
        assert.ok(ids.includes(path.slice(langDir(lang).length))&&path.startsWith(langDir(lang)),file+' → '+path)
      }
      titles.add(html.match(/<title>(.+?)<\/title>/)[1])
      if(lang!=='de'){
        assert.ok(html.includes('href="tel:+4948349628962">+49 4834 9628962</a>'),file)
        assert.doesNotMatch(html,/Saisonstart|Sturmhaube|Einzelfahrt|Richtpreis|Rundenrennen|Fahrten &amp; Preise|Fahrerzahl|Eure Auswahl|Öffnungszeiten|Anfahrt|Bahnmiete|Kindergeburtstag/,file)
      }
    }
    assert.ok(titles.size>=2,name)
  }
})

test('Seiten und Mediendateien funktionieren im Projekt-Unterverzeichnis', () => {
  for (const page of pages) {
    const html = read(page)
    const assets = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(m=>m[1])
    for (const match of html.matchAll(/srcset="([^"]+)"/g)) {
      for (const candidate of match[1].split(',')) assets.push(candidate.trim().split(' ')[0])
    }
    for (const raw of assets) {
      if (/^(?:https:\/\/|data:,|tel:\+\d+$)/.test(raw)) continue
      const u = new URL(raw, new URL(page,base))
      assert.ok(u.href.startsWith(base.href),page)
      const name = u.pathname.slice(base.pathname.length)
      assert.ok(files.includes(name),page+' → '+name)
      if (u.hash) assert.ok(read(name).includes('id="'+u.hash.slice(1)+'"'),page+' → '+name+u.hash)
    }
  }
  assert.equal(files.filter(f=>f.endsWith('.webp')).length,12)
  assert.ok(files.every(f=>!/\.(?:csv|xlsx|log|har|jpg|jpeg|png|pdf|zip|json)$/i.test(f)))
})
