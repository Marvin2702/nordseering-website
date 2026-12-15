(() => {
  'use strict';
  const root = document.getElementById('berater');
  if (!root) return;
  const byId = id => root.querySelector('#' + id);
  const form = byId('beratung-form');
  const mode = byId('anlass');
  const guests = byId('personen');
  const drivers = byId('fahrer');
  const hoods = byId('hauben');
  const check = byId('teilnahme');
  const exclusive = byId('exklusiv');
  const role = byId('rolle');
  const results = byId('beratung-ergebnis');
  const headline = byId('beratung-ergebnis-titel');
  const text = byId('beratung-text');
  const compare = byId('beratung-vergleich');
  const links = byId('beratung-weiter');
  const error = byId('beratung-fehler');
  const fields = [guests, drivers, hoods];
  const buttons = {
    gruppe: 'Rennen vergleichen',
    einzel: 'Einzelfahrt prüfen',
    familie: 'Karttypen ansehen',
    event: 'Event vorbereiten'
  };

  function node(parent, tag, content, cls) {
    const element = document.createElement(tag);
    if (content) element.textContent = content;
    if (cls) element.className = cls;
    parent.append(element);
    return element;
  }
  const note = content => node(text, 'p', content, 'note');
  const paragraph = content => node(text, 'p', content);
  function link(label, href, main = false) {
    const a = node(links, 'a', label, main ? 'btn' : 'btn alt');
    a.href = href;
    links.append(' ');
  }
  function call() {
    link('Zum Kontakt', 'kontakt.html', true);
  }
  function clear() {
    results.hidden = true;
    compare.hidden = true;
    for (const section of [text, compare, links, headline, error]) section.replaceChildren();
    error.hidden = true;
    for (const input of fields) {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-errormessage');
    }
  }
  function setMode() {
    const group = mode.value === 'gruppe';
    const solo = mode.value === 'einzel';
    byId('beratung-gruppe').hidden = !group;
    byId('beratung-hauben').hidden = !group;
    byId('beratung-teilnahme').hidden = !(group || solo);
    byId('beratung-familie').hidden = mode.value !== 'familie';
    byId('beratung-event').hidden = mode.value !== 'event';
    byId('beratung-frage-text').textContent = solo
      ? 'Bist du unter 16 Jahre alt, kleiner als 160 cm oder schwerer als 120 kg?'
      : 'Fährt jemand unter 16 Jahren, unter 160 cm oder über 120 kg selbst?';
    byId('beratung-start').textContent = buttons[mode.value];
    check.value = 'offen';
  }
  function invalid(input, msg) {
    error.hidden = false;
    error.textContent = msg;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-errormessage', error.id);
    input.focus();
    return false;
  }
  function count(input) {
    const raw = input.value.trim();
    const value = Number(raw);
    return /^\d+$/.test(raw) && Number.isSafeInteger(value) ? value : -1;
  }
  function raceComparison() {
    const races = window.kart?.races;
    const valid = Array.isArray(races) && races.length > 0 && races.every(r =>
      Array.isArray(r?.teile) && r.teile.length === 3 &&
      r.teile.every(n => Number.isSafeInteger(n) && n > 0) &&
      r.teile.reduce((sum, n) => sum + n, 0) === r.runden);
    if (!valid) {
      note('Der Rundenvergleich ist gerade nicht verfügbar. Bitte prüft die Angaben auf der Preisseite.');
      return;
    }
    compare.hidden = false;
    node(compare, 'h3', 'Wie viel davon ist das eigentliche Rennen?');
    node(compare, 'p', 'Die Zahl im Namen umfasst alle drei Teile. Die Runden sagen nicht, wie viele Minuten ihr fahrt.');
    const cards = node(compare, 'div', '', 'fields');
    for (const race of races) {
      const row = node(cards, 'div');
      const [training, qualifying, laps] = race.teile;
      node(row, 'strong', 'Top Race ' + race.runden);
      node(row, 'p', training + ' Runden Training, ' + qualifying + ' Runden Qualifikation, ' + laps + ' Runden Rennen.');
    }
    node(compare, 'p', 'Bei der Bahnmiete zählen Minuten. Die Zeitrennen über 30 und 45 Minuten sind eigene Formate. Die Top Races enthalten laut Beschreibung eine Siegerehrung mit Medaillen.');
    node(compare, 'p', 'Dieser Vergleich zeigt den Ablauf. Ob ihr teilnehmen könnt und welche Termine frei sind, müsst ihr gesondert prüfen.', 'note');
  }
  function groupResult() {
    const total = count(guests);
    const n = count(drivers);
    const amount = hoods.value.trim() ? count(hoods) : null;
    if (total < 1) return invalid(guests, 'Tragt die Anzahl aller Gäste als ganze Zahl ab 1 ein.');
    if (n < 1) return invalid(drivers, 'Tragt mindestens eine selbst fahrende Person als ganze Zahl ein.');
    if (n > total) return invalid(drivers, 'Es können nicht mehr Personen fahren als Gäste kommen.');
    if (amount !== null && (amount < 0 || amount > n)) {
      return invalid(hoods, 'Tragt für die Fahrer eine ganze Zahl zwischen 0 und ' + n + ' ein oder lasst das Feld leer.');
    }

    headline.textContent = total + (total === 1 ? ' Gast' : ' Gäste') + ', ' +
      (n === 1 ? 'eine Person fährt selbst' : n + ' fahren selbst');
    if (check.value !== 'nein') {
      paragraph(check.value === 'ja'
        ? 'Bitte klärt vor der Buchung, wer welches Kart fahren darf. Für Kinder sind der Fahrersitz und der Beifahrersitz getrennt zu prüfen.'
        : 'Klärt zuerst Alter, Größe und Gewicht der Fahrer. Die Voraussetzungen richten sich nach Kart und Angebot.');
    } else {
      note('Der Betrieb muss die Teilnahmebedingungen für das gewählte Rennen bestätigen.');
    }
    if (n > 10) {
      paragraph('Der Betrieb nennt höchstens zehn Personen gleichzeitig auf der Strecke. Fragt nach mehreren Läufen oder Fahrerwechseln und der Fahrzeit pro Person.');
    } else if (n < 7) {
      paragraph('Die veröffentlichten Gruppentarife beginnen bei sieben Personen. Für weniger Fahrer könnt ihr die Einzelfahrten prüfen oder einen eigenen Termin anfragen.');
    } else if (n < 10) {
      paragraph(n === 7
        ? 'Die Zeitrennen werden ab sieben Personen beschrieben. Das ist keine Zusage für ein Top Race.'
        : 'Für Top Race 45 und 55 nennen die Produkttexte acht Fahrer als Untergrenze. Klärt die Mindestzahl für jedes Rennen vorab.');
    }
    if (exclusive.value === 'ja') {
      if (n === 10) {
        paragraph('Für zehn Fahrer beschreiben die vier Top Races und die Bahnmieten über 30 oder 45 Minuten eine eigene Bahn. Lasst euch die Alleinnutzung für euren Termin und bei einem möglichen Ausfall bestätigen.');
      } else if (n < 10) {
        paragraph('Zuschauer und Mitfahrer sichern keine Exklusivität. Unter zehn Fahrern können andere Gruppen dazukommen. Fragt ausdrücklich nach Alleinnutzung und Mindestpreis.');
      } else {
        paragraph('Klärt für jeden Lauf, ob andere Gäste mitfahren dürfen und wie lange die Bahn euch allein gehört.');
      }
    } else if (exclusive.value === 'offen') {
      paragraph('Wenn ihr unter euch bleiben möchtet, klärt die Alleinnutzung vor der Buchung. Ein Gruppentarif allein genügt dafür nicht.');
    } else {
      paragraph('Auch bei einem gemeinsamen Lauf mit anderen Gästen können eine Mindestzahl und ein Mindestpreis gelten.');
    }
    if (amount === null) {
      paragraph('Klärt, wer einen Leihhelm braucht und wie viele Hauben ihr zusätzlich kaufen müsst.');
    } else if (amount === 0) {
      paragraph('Ihr plant keinen Haubenkauf. Klärt bei Leihhelmen, ob mitgebrachte Hauben akzeptiert werden.');
    } else {
      paragraph('Fragt nach dem Gesamtpreis inklusive ' + (amount === 1 ? 'einer Sturmhaube' : amount + ' Sturmhauben') + ' und wann ihr diese bezahlt.');
    }
    note('Der Preisvergleich zeigt ein Beispiel für zehn Fahrer. Den verbindlichen Gesamtpreis und die Zahlungstermine klärt ihr bei der regulären Buchung.');
    if (n === 10) raceComparison();
    if (n > 10) link('Event anfragen', 'events.html', true);
    else if (n < 10 && exclusive.value === 'ja') call();
    else link('Preise und Formate ansehen', n===10 ? ('preise.html'+(amount===null?'':'?hauben='+amount)+'#rennen') : 'preise.html', true);
    if (n > 10 || (n < 10 && exclusive.value === 'ja')) link('Preise ansehen', 'preise.html');
    if (check.value === 'ja' || total > n) link('Fahren mit Kindern', 'familie.html');
    link('Registrierung klären', 'registrierung.html');
    return true;
  }
  function soloResult() {
    headline.textContent = 'Vor deiner Einzelfahrt';
    paragraph(check.value === 'ja'
      ? 'Bitte kläre deine Teilnahme vorab mit der Bahn. Für Junior- und Erwachsenenkarts gelten unterschiedliche Vorgaben.'
      : 'Kläre vorab, ob du das gewünschte Kart fahren darfst.');
    paragraph('Prüfe die Startzeit und die Fahrdauer. Ein Gruppenrennen kann die Strecke belegen. Die Fahrerregistrierung sichert dir keinen Startplatz.');
    if (check.value !== 'nein') call();
    else link('Zur Buchungsvorschau', 'buchen.html', true);
    link('Einzelfahrten ansehen', 'preise.html');
    link('Fahrerregistrierung', 'registrierung.html');
  }
  function familyResult() {
    headline.textContent = 'Mit Kindern auf die Bahn';
    if (role.value !== 'mitfahren') {
      paragraph('Im Junior-Kart fährt das Kind selbst. Die Bahn nennt mindestens 10 Jahre und 150 cm. Beide Angaben und die Verfügbarkeit für euren Besuch vorab prüfen.');
    }
    if (role.value !== 'selbst') {
      paragraph('Im Twin-Kart fährt ein Erwachsener mit einem Kind als Beifahrer. Die Preisliste nennt 3 bis 10 Jahre für das Kind. Bitte klärt die Größen- und Gewichtsvorgaben und ob der Preis für beide gilt.');
    }
    note('Klärt auch, wer sich registrieren muss und welche Nachweise ihr für Minderjährige mitbringen sollt.');
    link('Familieninformationen', 'familie.html', true);
    link('Registrierung klären', 'registrierung.html');
  }
  function eventResult() {
    headline.textContent = 'Euer individuelles Event';
    paragraph('Nennt bei der Anfrage euren Wunschtag, die Zahl der Gäste und der Fahrer, die gewünschte Fahrzeit und ob ihr die Bahn für euch allein möchtet.');
    paragraph('Fragt bei mehr als zehn Fahrern nach Wechseln oder mehreren Läufen. Klärt auch, ob ihr das Bistro nutzen könnt und welche Verpflegung angeboten wird.');
    note('Eine Anfrage hält keinen Termin frei. Wartet auf ein Angebot und eine ausdrückliche Buchungsbestätigung.');
    link('Zum Eventkontakt', 'events.html', true);
  }

  form.addEventListener('input', clear);
  form.addEventListener('change', event => {
    clear();
    if (event.target === mode) setMode();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    clear();
    if (mode.value === 'gruppe' && !groupResult()) return;
    if (mode.value === 'einzel') soloResult();
    if (mode.value === 'familie') familyResult();
    if (mode.value === 'event') eventResult();
    results.hidden = false;
    headline.focus();
    headline.scrollIntoView({block:'center'});
  });
  byId('beratung-aendern').addEventListener('click', () => {
    clear();
    mode.focus();
    mode.scrollIntoView({block:'center'});
  });
  setMode();
  form.hidden = false;
})();
