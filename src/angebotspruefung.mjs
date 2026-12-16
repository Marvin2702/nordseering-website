// Prüft einen einzelnen, bereits aufbereiteten Tarif. Keine Reservierung oder Preisprognose.
function ganzzahl(wert, minimum = 0) {
  return Number.isSafeInteger(wert) && wert >= minimum
}

function datum(tag) {
  if (typeof tag !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(tag)) return false
  const zeit = Date.parse(tag)
  return Number.isFinite(zeit) && new Date(zeit).toISOString().slice(0, 10) === tag
}

function freigegeben(regel) {
  return regel?.status === 'freigegeben' && typeof regel.quelle === 'string' && regel.quelle.trim().length > 0
}

export function pruefeGruppenfahrt(angebot, wunsch, auskunft) {
  const { teilnahme: t, preis: p, produkt, von, bis } = angebot ?? {}
  const { tag, fahrer, exklusiv } = wunsch ?? {}
  if (!datum(tag) || !Array.isArray(fahrer) || !fahrer.length || typeof exklusiv !== 'boolean') return 'angaben-fehlen'
  if (typeof produkt !== 'string' || !produkt.trim() || !datum(von) || !datum(bis) || von > bis ||
      !freigegeben(t) || !freigegeben(p) || !freigegeben(angebot.registrierung) ||
      !freigegeben(angebot.storno)) return 'klaeren'
  if (tag < von || tag > bis) return 'tarif-ungueltig'
  if (![t.abJahren, t.abCm, t.bisKg, t.min, t.max].every(n => ganzzahl(n, 1)) ||
      t.min > t.max || !(t.exklusivAb === null || ganzzahl(t.exklusivAb, 1))) return 'klaeren'
  const anzahl = fahrer.length
  if (anzahl < t.min || anzahl > t.max ||
      (exklusiv && (t.exklusivAb === null || anzahl < t.exklusivAb))) return 'unpassend'
  for (const f of fahrer) {
    if (!ganzzahl(f?.jahre) || ![f.cm, f.kg].every(n => Number.isFinite(n) && n > 0)) return 'angaben-fehlen'
    if (f.jahre < t.abJahren || f.cm < t.abCm || f.kg > t.bisKg) return 'unpassend'
  }
  if (![p.proKopfCent, p.pflichtGesamtCent, p.heuteCent].every(n => ganzzahl(n)) ||
      p.proKopfCent === 0 || p.fuerAnzahl !== anzahl) return 'klaeren'
  const gesamt = anzahl * p.proKopfCent + p.pflichtGesamtCent
  if (!ganzzahl(gesamt) || gesamt < p.heuteCent) return 'klaeren'
  if (auskunft?.produkt !== produkt || auskunft.tag !== tag || auskunft.anzahl !== anzahl) return 'auskunft-fehlt'
  if (auskunft.status === 'verkauf-beendet') return 'verkauf-beendet'
  if (auskunft.status === 'ausgebucht') return 'ausgebucht'
  if (auskunft.status !== 'verfuegbar' || !ganzzahl(auskunft.plaetze)) return 'auskunft-fehlt'
  if (auskunft.plaetze < anzahl) return 'zu-wenig-plaetze'
  if (exklusiv && auskunft.exklusiv !== true) return 'klaeren'
  if (auskunft.waehrung !== 'EUR' || auskunft.gesamtCent !== gesamt ||
      auskunft.heuteCent !== p.heuteCent || auskunft.restCent !== gesamt - p.heuteCent) return 'klaeren'
  return 'vergleich-moeglich'
}
