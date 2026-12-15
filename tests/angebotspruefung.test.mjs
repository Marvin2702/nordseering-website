import test from 'node:test'
import assert from 'node:assert/strict'
import { pruefeGruppenfahrt } from '../src/angebotspruefung.mjs'

// Ausschließlich synthetische Grenzwerte und Centbeträge.
function fall(n = 10) {
  const ok = { status: 'freigegeben', quelle: 'Testfall' }
  const produkt = 'test-A', tag = '2031-06-08'
  const gesamtCent = 1234 * n + 70
  return [
    { produkt, von: tag, bis: '2031-06-09', registrierung: { ...ok }, storno: { ...ok },
      teilnahme: { ...ok, abJahren: 18, abCm: 170, bisKg: 99, min: 9, max: 11, exklusivAb: 10 },
      preis: { ...ok, proKopfCent: 1234, pflichtGesamtCent: 70, heuteCent: 321, fuerAnzahl: n } },
    { tag, exklusiv: true, fahrer: Array.from({ length: n }, () => ({ jahre: 18, cm: 170, kg: 99 })) },
    { produkt, tag, status: 'verfuegbar', anzahl: n, plaetze: n, exklusiv: true,
      waehrung: 'EUR', gesamtCent, heuteCent: 321, restCent: gesamtCent - 321 }
  ]
}
const gut = 'vergleich-moeglich'
test('Alle Fahrer prüfen, auch den letzten an jeder Teilnahmegrenze', () => {
  for (const [feld, grenze, richtung] of [['jahre',18,1],['cm',170,1],['kg',99,-1]]) {
    for (const i of [-1,0,1]) {
      const f = fall()
      f[1].fahrer.at(-1)[feld] = grenze + i * richtung
      assert.equal(pruefeGruppenfahrt(...f), i < 0 ? 'unpassend' : gut)
    }
  }
})
test('Gruppentarif, Exklusivität und verfügbare Plätze getrennt prüfen', () => {
  for (const n of [8,9,10,11,12]) {
    const f = fall(n)
    assert.equal(pruefeGruppenfahrt(...f), n >= 10 && n <= 11 ? gut : 'unpassend')
    f[1].exklusiv = false
    assert.equal(pruefeGruppenfahrt(...f), n >= 9 && n <= 11 ? gut : 'unpassend')
  }
  const f = fall()
  f[2].plaetze--
  assert.equal(pruefeGruppenfahrt(...f), 'zu-wenig-plaetze')
})
test('Kein Vergleich bei Lücken und Widersprüchen', () => {
  for (const feld of ['preis','teilnahme','registrierung','storno']) {
    const f = fall()
    f[0][feld].status = 'offen'
    assert.equal(pruefeGruppenfahrt(...f), 'klaeren')
    f[0][feld].status = 'freigegeben'
    f[0][feld].quelle = ' '
    assert.equal(pruefeGruppenfahrt(...f), 'klaeren')
  }
  for (const feld of ['heuteCent','gesamtCent','restCent']) {
    const f = fall()
    f[2][feld]++
    assert.equal(pruefeGruppenfahrt(...f), 'klaeren')
  }
  const f = fall()
  delete f[0].preis.pflichtGesamtCent
  assert.equal(pruefeGruppenfahrt(...f), 'klaeren')
})
test('Verkaufsende, Ausbuchung und technische Lücken sind unterschiedliche Ergebnisse', () => {
  for (const [status,soll] of [['verkauf-beendet','verkauf-beendet'],['ausgebucht','ausgebucht'],['fehler','auskunft-fehlt']]) {
    const f = fall()
    f[2].status = status
    assert.equal(pruefeGruppenfahrt(...f), soll)
  }
  const f = fall()
  assert.equal(pruefeGruppenfahrt(f[0], f[1]), 'auskunft-fehlt')
  f[2].produkt = 'test-B'
  assert.equal(pruefeGruppenfahrt(...f), 'auskunft-fehlt')
})
test('Nur für das gültige Datum und vollständige Angaben prüfen', () => {
  const f = fall()
  f[1].tag = '2031-06-10'
  assert.equal(pruefeGruppenfahrt(...f), 'tarif-ungueltig')
  f[1].tag = '2031-02-31'
  assert.equal(pruefeGruppenfahrt(...f), 'angaben-fehlen')
  f[1].tag = f[2].tag
  delete f[1].fahrer[0].kg
  assert.equal(pruefeGruppenfahrt(...f), 'angaben-fehlen')
})
