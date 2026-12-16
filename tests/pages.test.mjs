import assert from 'node:assert/strict'
import fs from 'node:fs'
import test from 'node:test'
import path from 'node:path'

const folder = 'docs'
const files = fs.readdirSync(folder, {recursive:true}).map(name => name.replaceAll('\\','/'))
const pages = files.filter(name => name.endsWith('.html')&&name!=='regiondo/index.html')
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
    assert.doesNotMatch(html, /<form[^>]*action=|<script[^>]*src="https?:|<input[^>]*type="(?:password|email)"/i, page)
    assert.doesNotMatch(html,/nordseering\.de|\.php\b|data-katalog|jsessionid/i,page)
    assert.equal(html.match(/<h1\b/g)?.length,1,page)
    if(page.endsWith('registrierung.html')){
      assert.ok(html.includes('frame-src https://registration.rc-timing.ch'))
      const frames=html.match(/<iframe [^>]+>/g)||[]
      assert.equal(frames.length,1)
      assert.match(frames[0],/src="https:\/\/registration\.rc-timing\.ch\/887c158e-f7d8-11e9-8f0b-362b9e155667\/de"/)
      assert.match(frames[0],/sandbox="allow-forms allow-scripts allow-same-origin"/)
      assert.match(frames[0],/loading="eager"/)
      assert.doesNotMatch(frames[0],/hidden|inert|tabindex="-1"|allow-top-navigation|allow-popups/)
      assert.doesNotMatch(html,/rc-start|rcVorschau|Nur Ansicht|Preview only/)
    }else{
      assert.doesNotMatch(html,/<iframe/)
      assert.ok(html.includes(page.endsWith('buchen.html')?"frame-src 'self'":"frame-src 'none'"))
    }
  }
  assert.ok(read('buchen.html').includes('Erst wenn die Bahn eure Startzeit bestätigt hat'))
  assert.doesNotMatch(read('buchen.html'),/Weitere Pflichtkosten|unverbindliche Rechnung|Testseite|Prüfhinweis|Freigabestatus/i)
  assert.doesNotMatch(read('stil.css'),/#rc-view[^{]*\{[^}]*(pointer-events:none|transform:|overflow:hidden)/)
})

test('Integrierte Terminauswahl, Produktansicht und Vor-Ort-Kauf sind vom Bezahlvorgang getrennt',()=>{
  for(const lang of ['','en/','da/']){
    const book=read(lang+'buchen.html')
    assert.match(book,/<button id="weiter"[^>]+aria-controls="anbieter"/)
    assert.ok(book.includes('id="wunschtag" min="2027-04-01"'))
    assert.match(book,/<button id="regiondo-laden"[^>]* hidden><\/button>/)
    assert.match(book,/<section class="panel" id="ohne-rechner">[\s\S]+?href="tel:[^"]+"[\s\S]+?href="preise.html"/)
    assert.match(book,/<div class="config" hidden>/)
    assert.match(book,/<script defer blocking="render" src="(?:\.\.\/)?berater\.js"><\/script>/)
    assert.match(book,/<select id="produkt"><\/select>/)
    assert.match(book,/<span id="kategorie"><\/span>/)
    assert.match(book,/<h2 id="bon" tabindex="-1"><\/h2>/)
    assert.match(book,/<details id="anruf">[\s\S]*?id="termin-merkhilfe"/)
    assert.doesNotMatch(book,/unklarem Zahlungsstatus|whether payment went through|tvivl om betalingen|Erneut versuchen|Try again|Prøv igen/)
    assert.doesNotMatch(book,/Angebot hier laden|Load offer here|Indlæs tilbud her/)
    assert.match(book,/<button id="mobil-weiter"[^>]+aria-controls="anbieter"/)
    assert.ok(book.includes('id="kurzpreis"'))
    assert.ok(book.includes('id="alternative"'))
    assert.ok(book.includes('id="regiondo-status" role="status"'))
    assert.doesNotMatch(book,/gruppen\.php|data-katalog|js\.stripe|widgets\.regiondo/)
    for(const id of ['index','familie','preise','buchen','events']){
      const html=read(lang+id+'.html')
      assert.match(html,lang==='en/'?/at the track for €4/:lang==='da/'?/på banen for 4 €/:/vor Ort eine für 4 €/,lang+id)
    }
  }
  for(const script of files.filter(f=>f.endsWith('.js')))assert.doesNotMatch(read(script),/nordseering\.de|gruppen\.php|target\.dataset\.katalog/,script)
  const shell=read('regiondo/index.html')
  assert.match(shell,/noindex,nofollow/)
  assert.match(shell,/form-action 'none'/)
  assert.match(shell,/frame-src 'none'/)
  assert.doesNotMatch(shell,/<form|<input|<script[^>]*src="https:/)
  assert.ok(read('buchung.js').includes("setAttribute('sandbox','allow-scripts')"))
  assert.ok(read('regiondo/anzeige.js').includes("toUpperCase()!=='GET'"))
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

test('Saison und Reservierung stehen auch ohne Skripte im Hauptinhalt',()=>{
  for(const [dir,opening] of [['','Onlinebuchung ab'],['en/','Online booking opens on'],['da/','Onlinebooking åbner den']]){
    for(const id of ['index','preise','buchen']){
      const html=read(dir+id+'.html')
      const area=html.match(id==='buchen'?/id="ohne-rechner">([\s\S]*?)<\/section>/:/<main [^>]+>([\s\S]*?)<\/main>/)[1]
      assert.ok(area.includes(opening+' <time datetime="2027-04-01">'),dir+id)
      assert.ok(area.includes('href="tel:+4948349628962"'),dir+id)
    }
    const family=read(dir+'familie.html')
    assert.match(family,/je Fahrer, Twin je Fahrt|per driver\. The Twin price is per session|pr\. kører\. Twin-prisen gælder pr\. tur/)
    assert.doesNotMatch(read(dir+'preise.html'),/Preisbasis und Ausrüstung|Check the price and equipment|Spørg om pris og udstyr/)
  }
})
