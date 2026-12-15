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
  assert.equal(pages.length,19)
  assert.ok(pages.includes('index.html'))
  assert.ok(!files.includes('CNAME'))
  for (const page of pages) {
    const html = read(page)
    assert.match(html, /class="logo"[^>]*>.*<small>Saisonstart 01\.04\.2027<\/small>/, page)
    assert.doesNotMatch(html, /Lokale Vorschau|Testseite ·|Preisliste 20\d\d|target="_blank"/i, page)
    assert.match(html, /<meta [^>]*noindex[^>]*name="robots"/, page)
    assert.match(html, /form-action 'none'/, page)
    assert.match(html, /connect-src 'none'/, page)
    assert.doesNotMatch(html, /<iframe|<form[^>]*action=|<script[^>]*src="https?:|<input[^>]*type="(?:password|email)"/i, page)
    assert.equal(html.match(/<h1\b/g)?.length,1,page)
    if(page==='registrierung.html')assert.ok(html.includes('frame-src https://registration.rc-timing.ch'))
    else assert.ok(html.includes("frame-src 'none'"))
  }
  assert.ok(read('buchen.html').includes('Kein Buchungsabschluss und keine Zahlung'))
  assert.ok(read('seite.js').includes("setAttribute('sandbox','allow-scripts allow-same-origin')"))
  assert.ok(read('seite.js').includes('frame.inert=true'))
  assert.ok(read('registrierung.html').includes('Eingaben und Absenden sind hier gesperrt'))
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
