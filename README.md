# Nordseering Büsum

Website-Relaunch der Outdoor-Kartbahn in Büsum. Gäste sollen am Handy ein passendes Angebot finden, den Gesamtpreis verstehen und einen verfügbaren Termin buchen können.

**Projektstand** · Die [Testseite auf GitHub Pages](https://marvin2702.github.io/nordseering-website/) enthält die Angebotsauswahl, einen Vergleich für bis zu drei Pakete, einen Kostenrechner und den Planer für Firmenevents. Die [bestehende Website](https://www.nordseering.de/) läuft unabhängig von diesem Repository.

## Projektübersicht

| Bereich | Einstieg |
| --- | --- |
| Anforderungen und Prüffälle | [Briefing zum Relaunch](docs/relaunch.md) |
| Bestand und Freigabe | [Prüfung der Gruppenangebote](docs/pruefung.md) |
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
node --test tests/*.test.mjs
node tests/browser.mjs
```

Der [Workflow](.github/workflows/checks.yml) prüft den erzeugten Stand, die Dateiauswahl, Paketregeln und den Preisfilter. Die Testseite bleibt auf `noindex`. Das echte RC-Timing-Formular lädt auf der Registrierungsseite automatisch. Niemals Testdaten in das echte Formular eingeben oder Anmeldungen, Anfragen und Buchungen bei einem Test abschicken.

## Termin und Registrierung

Auf der [Buchungsseite](https://marvin2702.github.io/nordseering-website/buchen.html) bleibt die Fahrtauswahl beim Wechsel zur Registrierung und zurück im selben Tab erhalten. Wunschtermin und Richtpreis haben keine Reservierungswirkung. Die Auswahl wird beim Rückweg aus dem Speicher entfernt und nur innerhalb einer Stunde übernommen. Persönliche Angaben gehen direkt an RC-Timing. Eine Verbindung zu einem Regiondo-Kundenkonto ist nicht nachgewiesen.

Sobald der Terminbereich der [Buchungsseite](docs/buchung.js) im Browser sichtbar ist, lädt die Regiondo-Katalogansicht automatisch in einem [isolierten Rahmen](docs/regiondo/anzeige.js). Regiondo erhält dabei die IP-Adresse und Browserdaten und kann Cookies setzen. Aus der Auswahl wird nur die Produktkennung übergeben. Wunschdatum, Uhrzeit, Extras, Fahrerzahl und Anzahl der Karts werden beim Laden nicht an Regiondo übermittelt.

Die Ansicht gleicht den Produkttitel ab. Vor dem Saisonstart bleiben der Öffnungstermin und der Anruf im Vordergrund, auch wenn der Katalog noch den früheren Verkaufszeitraum anzeigt oder ausfällt. Erst bei einem verfügbaren Buchungsmodul und erreichtem Saisonstart wechselt die Hauptaktion auf „Online buchen“. Der Katalog allein bestätigt weder freie Plätze noch Zahlungsbeträge. Für Preisänderungen auch die hinterlegten Produkttitel abgleichen.

Der [Direktlink mit Angebot und Fahrerzahl](https://marvin2702.github.io/nordseering-website/buchen.html?angebot=top-35&anzahl=10#bon) zeigt die Summe nach dem Laden der Auswahl. Unbekannte Angebote fallen auf die Einzelfahrt zurück. Fehlen die Skripte, bleiben Kontakt und Preisliste anstelle einer unzutreffenden Vorauswahl sichtbar. Alter und Größe in der Beratung bleiben ausschließlich in den aktuellen Eingabefeldern.

Der vollständige Kalender benötigt eigene Kennungen aus dem [Regiondo-Widget-Editor](https://support.regiondo.com/hc/de/articles/20179528874140-Wie-man-den-Widget-Editor-benutzt). Verwendet ausschließlich für Tests freigegebene Buchungswidgets. Der optionale lokale Befehl `node src/site.mjs --release --regiondo-test=PFAD_ZUR_DATEI` erzeugt den getrennten, nicht indexierbaren Stand `dist/regiondo-test/`. Die lokale JSON-Datei enthält `testSystem` mit dem Wert `true` und unter `widgets` je Sprache eine Zuordnung von Paketkennung zu Widget-ID. Beispiel für den Aufbau eines Schlüssels ist `widgets.de.top-25`. Keine Kennwörter, API-Schlüssel oder Buchungsdaten hinterlegen. Die Kennungen werden im Browser sichtbar. Der Teststand bleibt außerhalb von GitHub Pages. Weder der gewöhnliche Build noch die normale Domainausgabe aktivieren Testkalender.

Vor dem Einsatz die vom Anbieter freigegebene Herkunft, Kalendersprache, Teilnehmerzahl, gültige Termine, Preis einschließlich Pflichtkosten, Zahlungsaufteilung und technischen Freigaben überprüfen. Zahlungsanbieter sind im Teststand gesperrt. Der End-to-End-Test eines Kaufs setzt eine separate Testfreigabe und geeignete Anbieterumgebung voraus.

## Sprachen

Jede der 19 Seiten ist auf [Deutsch](https://marvin2702.github.io/nordseering-website/), [Englisch](https://marvin2702.github.io/nordseering-website/en/) und [Dänisch](https://marvin2702.github.io/nordseering-website/da/) verfügbar. Der Sprachwechsel führt zur entsprechenden Seite. Ohne JavaScript funktionieren die Sprachlinks ebenfalls. Mit JavaScript übernimmt der Browser zusätzlich die aktuelle Auswahl. Der [Sprachwechsel](docs/sprache.js) übergibt dafür Filter und gewählte Pakete in der Adresse und weitere Angaben einmalig im selben Browser-Tab.

Pflegt kurze Texte gemeinsam in [texte.mjs](src/texte.mjs) in der Reihenfolge Deutsch, Englisch, Dänisch. Für [Besuchshinweise und Bildtexte](src/lokal.mjs), [FAQ](src/faq.mjs), Firmenevents ([EN](src/event-en.html), [DA](src/event-da.html)) und Unterseiten ([EN](src/neben-en.mjs), [DA](src/neben-da.mjs)) gibt es eigene Sprachfassungen. Preise und Produktkennungen kommen immer aus [daten.js](docs/daten.js). Auch die dynamischen Texte in [seite.js](docs/seite.js) und [berater.js](docs/berater.js) in allen drei Sprachen prüfen. Reihenfolge der Optionen im Eventplaner beibehalten, damit die Übergabe zwischen den Sprachen stimmt.

## Standort und Suchmaschinen

[Standort, Zeiten, Fotos und FAQ](src/standort.mjs) liefern die Inhalte für Gäste und [strukturierte Daten](src/seo.mjs). Gebt Änderungen an Saison, Telefon oder Preisen erst nach Abgleich mit dem Betrieb frei. Die Schrift [Archivo](https://fonts.google.com/specimen/Archivo) wird lokal als variable WOFF2-Datei mit [OFL-Lizenz](docs/media/LIZENZ-archivo.txt) geladen.

Die Testseiten tragen `noindex,nofollow`. Ihre Social Cards verweisen auf GitHub Pages. Weder Canonicals der späteren Domain noch eine öffentliche Sitemap werden im Testzweig ausgeliefert.

`node src/site.mjs --release` erzeugt einen [separaten lokalen Entwurf](src/release.mjs) in `dist/nordseering/`. Er enthält Canonicals je Sprachversion, übersetzte Verzeichnisse, gegenseitige `hreflang`-Verweise, `robots.txt` und eine Sitemap mit 48 Einträgen für 16 Seiten in drei Sprachen. Die drei Rechtsseiten jeder Sprache bleiben außerhalb der Sitemap. Der Befehl lädt nichts hoch. Er dient der Prüfung der Zielpfade und Metadaten.

Vor dem Livegang sind insbesondere der Buchungsabschluss, die vollständige Fahrerregistrierung, die endgültigen Rechtstexte und die Weiterleitungen für frühere Einstiegsadressen zu prüfen. Die Freigabe der Livesite erfolgt separat.

## Öffentliche Inhalte

Dateien, Issues, Kommentare und Testprotokolle sind öffentlich. Verwende ausschließlich freigegebene Inhalte und synthetische Testdaten. Kunden- und Buchungsdaten, Zugangsdaten, interne Unterlagen und ungeklärtes Bildmaterial bleiben außerhalb des Repositorys. Prüfe vor jedem Commit die vorgemerkten Änderungen mit `git diff --cached`.
