import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

// Nur die lokale Preisseite rendern. Keine Auswahl anklicken oder Anbieter laden.
const locales=[
  ['','4 von 13 Angeboten im Filter','460 € für 10 Fahrer'],
  ['en/','Showing 4 of 13 options','€460 for 10 drivers'],
  ['da/','Viser 4 af 13 muligheder','460 € for 10 kørere']
]
for(const [prefix,count,price] of process.argv[2]?locales.slice(0,1):locales){
const page = pathToFileURL(resolve(process.argv[2] ?? 'docs/'+prefix+'preise.html'))
page.search = 'anzahl=10&typ=rennen'
const html = execFileSync(process.env.CHROME_BIN || 'google-chrome', [
  '--headless', '--disable-background-networking', '--host-resolver-rules=MAP * ~NOTFOUND',
  '--dump-dom', page.href
], { encoding: 'utf8', timeout: 30000, stdio: ['ignore', 'pipe', 'ignore'] })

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
}
