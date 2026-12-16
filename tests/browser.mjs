import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

// Lokales HTML ohne externe Verbindungen. Keine Anbieteraufrufe.
function render(page){
  return execFileSync(process.env.CHROME_BIN || 'google-chrome', [
    '--headless', '--disable-background-networking', '--host-resolver-rules=MAP * ~NOTFOUND',
    '--dump-dom', page.href
  ], { encoding: 'utf8', timeout: 30000, stdio: ['ignore', 'pipe', 'ignore'] })
}
const locales=[
  ['','4 von 13 Angeboten im Filter','460 € für 10 Fahrer'],
  ['en/','Showing 4 of 13 options','€460 for 10 drivers'],
  ['da/','Viser 4 af 13 muligheder','460 € for 10 kørere']
]
for(const [prefix,count,price] of process.argv[2]?locales.slice(0,1):locales){
const page = pathToFileURL(resolve(process.argv[2] ?? 'docs/'+prefix+'preise.html'))
page.search = 'anzahl=10&typ=rennen'
const html = render(page)

const cards = [...html.matchAll(/<[^<>]+\sdata-id="([^"]+)"[^<>]*>/g)]
const matches = cards.filter(([tag]) => !/\sclass="[^"]*\boutside\b/.test(tag))
assert.equal(cards.length, 13, 'Angebotskarten unvollständig')
assert.deepEqual(matches.map(([, id]) => id), ['top-25', 'top-35', 'top-45', 'top-55'])
assert.ok(html.includes(count), 'Trefferzahl fehlt für '+prefix)
assert.ok(html.includes(price), 'Grundpreis für zehn Fahrer fehlt für '+prefix)
assert.ok(html.includes('buchen.html?angebot=top-25&amp;anzahl=10'), 'Auswahl wird nicht übergeben')
assert.ok(!/<(?:iframe|script|img|source)\b[^>]*\ssrc="(?:https?:)?\/\//i.test(html),
  'Externe Quelle auf der Preisseite eingebunden')
console.log('Preisfilter in Chrome geprüft für '+(prefix.slice(0,2)||'de')+'.')

if(process.argv[2])continue
const booking=pathToFileURL(resolve('docs/'+prefix+'buchen.html'))
booking.search='angebot=top-35&anzahl=10'
booking.hash='bon'
const selection=render(booking)
assert.match(selection,/<h2 id="bon"[^>]*>Top Race 35<\/h2>/)
assert.ok(selection.includes('<span id="kategorie">Top Race 35</span>'))
assert.ok(selection.includes(prefix==='en/'?'10 drivers × €56':prefix==='da/'?'10 kørere × 56 €':'10 Fahrer × 56 €'))
assert.match(selection,/<section class="panel" id="ohne-rechner" hidden/)
assert.equal([...selection.matchAll(/name="paket"/g)].length,4)
const sum=prefix==='en/'?'€560':'560 €'
assert.ok(selection.match(/<div class="sum">.*?<\/div>/)?.[0].includes(sum))
assert.ok(selection.match(/<a [^>]+id="kurzpreis">.*?<\/a>/)?.[0].includes(sum))
assert.match(selection,/<section id="anbieter" aria-labelledby="termin-titel">/)
assert.doesNotMatch(selection,/<iframe\b/)
console.log('Paket, Fahrerzahl und Preis in Chrome geprüft für '+(prefix.slice(0,2)||'de')+'.')
}
