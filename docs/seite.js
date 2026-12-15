'use strict'
const menu = document.getElementById('menu')
const nav = document.getElementById('links')

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  menu.textContent = open ? 'Schließen' : 'Menü'
  nav.classList.toggle('open', open)
}

menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')))
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})
document.addEventListener('click', event => {
  if (!nav.contains(event.target) && event.target !== menu) setMenu(false)
})

const params = new URLSearchParams(location.search)
const gear = document.getElementById('gear')
if (gear) {
  const count = params.get('hauben')
  if (/^(?:[0-9]|10)$/.test(count)) gear.value = count
  function updateTotals() {
    const quantity = Number(gear.value)
    for (const [index, card] of [...document.querySelectorAll('[data-race]')].entries()) {
      const race = window.kart.races[index]
      const sum = race.liste * 10 + quantity * window.kart.haube
      card.querySelector('output').textContent = sum + ' €'
      card.querySelector('a').href = 'buchen.html?angebot=top-' + race.runden + '&hauben=' + quantity
    }
  }
  gear.addEventListener('change', updateTotals)
  updateTotals()
}

const product = document.getElementById('angebot')
if (product) {
  const selected = params.get('angebot')
  if ([...product.options].some(option => option.value === selected)) product.value = selected
  const details = document.getElementById('auswahl')
  const state = document.getElementById('szenario')
  const help = document.getElementById('hilfe')
  function show() {
    const name = product.selectedOptions[0].text
    const race = window.kart.races.find(r => 'top-' + r.runden === product.value)
    const gearValue = params.get('hauben')
    const qty = /^(?:[0-9]|10)$/.test(gearValue) ? Number(gearValue) : 0
    details.textContent = race
      ? name + ' · 10 Fahrer · ' + qty + ' zusätzliche Sturmhauben · ' +
        (race.liste * 10 + qty * window.kart.haube) + ' € im Rechenbeispiel nach der Preisliste 2025.'
      : name + ' · In der Testansicht wird kein Termin reserviert.'
    help.textContent = {
      plan: 'Im regulären Ablauf prüft ihr den Termin, die Teilnehmerzahl und den Zahlungsplan bei Regiondo. Hier werden keine Termine abgerufen.',
      full: 'Beispiel für einen ausgebuchten Termin. Wählt einen anderen Tag oder prüft eine andere Fahrt. Eure Auswahl bleibt erhalten.',
      error: 'Beispiel für eine Störung. Versucht es später erneut. Bei Fragen zu einer bestehenden Buchung wendet euch an die Kartbahn.'
    }[state.value]
  }
  product.addEventListener('change', show)
  state.addEventListener('change', show)
  show()
}
