# Nordseering Büsum

Website-Relaunch der Outdoor-Kartbahn in Büsum. Gäste sollen am Handy ein passendes Angebot finden, den Gesamtpreis verstehen und einen verfügbaren Termin buchen können.

**Projektstand** · Die Projektstruktur ist eingerichtet. Als Nächstes werden die veröffentlichten Angebote und der Buchungsablauf geprüft. Die [bestehende Website](https://www.nordseering.de/) läuft unabhängig von diesem Repository.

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
4. Übernimm geprüfte Änderungen nach Freigabe in `main`. Die Veröffentlichung auf der Live-Domain erfolgt separat. Es gibt kein automatisches Deployment.

## Lokal prüfen

Nach dem Vormerken der Änderungen mit Git prüft `node --test tests/repository.test.mjs` die Dateiauswahl und relative Links in den Markdown-Dokumenten. Der Test läuft mit Node.js 24 ohne zusätzliche Pakete. [Der Workflow](.github/workflows/checks.yml) führt ihn bei Pull Requests und Änderungen an `main` aus.

## Öffentliche Inhalte

Dateien, Issues, Kommentare und Testprotokolle sind öffentlich. Verwende ausschließlich freigegebene Inhalte und synthetische Testdaten. Kunden- und Buchungsdaten, Zugangsdaten, interne Unterlagen und ungeklärtes Bildmaterial bleiben außerhalb des Repositorys. Prüfe vor jedem Commit die vorgemerkten Änderungen mit `git diff --cached`.
