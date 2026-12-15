# Nordseering Büsum

Website-Relaunch der Outdoor-Kartbahn in Büsum. Gäste sollen am Handy ein passendes Angebot finden, den Gesamtpreis verstehen und einen verfügbaren Termin buchen können.

**Projektstand** · Die [Testseite auf GitHub Pages](https://marvin2702.github.io/nordseering-website/) enthält die Angebotsauswahl, einen Vergleich für bis zu drei Pakete, einen Kostenrechner und den Planer für Firmenevents. Die [bestehende Website](https://www.nordseering.de/) läuft unabhängig von diesem Repository.

## Projektübersicht

| Bereich | Einstieg |
| --- | --- |
| Anforderungen und Prüffälle | [Briefing zum Relaunch](docs/relaunch.md) |
| Aufgaben und offene Fragen | [GitHub Issues](https://github.com/Marvin2702/nordseering-website/issues) |
| Änderungen zur Prüfung | [Pull Requests](https://github.com/Marvin2702/nordseering-website/pulls) |
| Automatische Prüfungen | [GitHub Actions](https://github.com/Marvin2702/nordseering-website/actions) |

## Von der Aufgabe zur Freigabe

1. Beschreibe im Issue, was ein Gast erreichen will und woran sich die Lösung prüfen lässt.
2. Erstelle für die Aufgabe einen Branch von `main`, zum Beispiel `codex/audit`.
3. Öffne einen Pull Request als Entwurf. Verlinke die Aufgabe und dokumentiere die Testergebnisse. Ergänze bei sichtbaren Änderungen eine Vorschau oder Screenshots für Smartphone und Desktop.
4. Übernimm geprüfte Änderungen nach Freigabe in `main`. GitHub Pages veröffentlicht Änderungen an `docs/` auf `codex/testseite` automatisch. Die Veröffentlichung auf der Live-Domain erfordert eine eigene Freigabe.

## Lokal prüfen

Die HTML-Dateien werden mit Node.js 24 ohne zusätzliche Pakete erzeugt. [Angebote und Rechenregeln](docs/daten.js), [Seitengerüst und Hauptseiten](src/site.mjs), [Firmenevents](src/event.html) und [weitere Seiten](src/neben.mjs) sind die Quellen. Ändere die generierten HTML-Dateien über diese Quellen. Prüfe mit Chrome, unter Windows mit gesetzter Umgebungsvariable `CHROME_BIN` für den vollständigen Programmpfad.

```sh
node src/site.mjs
node src/site.mjs --check
node --test tests/repository.test.mjs tests/pages.test.mjs tests/fahrten.test.mjs
node tests/browser.mjs
```

Der [Workflow](.github/workflows/checks.yml) prüft den erzeugten Stand, die Dateiauswahl, Paketregeln und den Preisfilter. Die Testseite bleibt auf `noindex`. RC-Timing öffnet erst auf Wunsch eine gesperrte Ansicht. Die externe Buchungsseite erhält beim Öffnen die Produktkennung. Verfügbarkeit und fällige Zahlungen sind dort zu prüfen. Niemals echte Anmeldungen, Anfragen oder Buchungen bei einem Test abschicken.

## Öffentliche Inhalte

Dateien, Issues, Kommentare und Testprotokolle sind öffentlich. Verwende ausschließlich freigegebene Inhalte und synthetische Testdaten. Kunden- und Buchungsdaten, Zugangsdaten, interne Unterlagen und ungeklärtes Bildmaterial bleiben außerhalb des Repositorys. Prüfe vor jedem Commit die vorgemerkten Änderungen mit `git diff --cached`.
