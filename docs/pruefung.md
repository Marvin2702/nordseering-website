# Vor der Angebotsfreigabe

Zu [Aufgabe 1](https://github.com/Marvin2702/nordseering-website/issues/1) und den [Projektanforderungen](relaunch.md).

## Bestand

Pro erreichbarer Adresse erfassen wir Herkunft, Prüfdatum, Antwortstatus, Ziel nach Weiterleitung, Inhalt, Auswirkung auf Gäste und Entscheidung. Wir prüfen Seiten mit und ohne JavaScript sowie Mobil- und Desktopansicht. Produktparameter und Sprungmarken bleiben Teil der Prüfung. Für jede URL wird festgehalten, ob sie erhalten, passend umgeleitet, ersetzt oder entfernt werden soll. Bilddateien bleiben bis zur Freigabe von Aktualität und Nutzungsrechten außerhalb des Projekts.

Ein HTTP-Erfolg bestätigt nur den Abruf. Bei dynamischen Angeboten prüfen wir zusätzlich Produktidentität, angezeigten Verkaufsstatus, verfügbare Plätze und einen verständlichen nächsten Schritt. Ein fehlender Kalender belegt keine Ausbuchung.

## Gruppenfahrt

Das [Prüfmodul](../src/angebotspruefung.mjs) verarbeitet einen vorbereiteten Gruppentarif in Eurocent für einen bestimmten Tag und eine bestimmte Gruppengröße. Es prüft einheitliche Teilnahmegrenzen für Fahrer und einen Preis pro Kopf zuzüglich bereits ermittelter Pflichtkosten der Gruppe. Die Anzahlung ist ein Betrag für die gesamte Gruppe. Unterschiedliche Karts, Mitfahrer, Pauschalmieten und gemischte Tarife benötigen eigene Regeln und dürfen diesem Modell nicht als einheitlicher Tarif übergeben werden.

1. Regeln für Teilnahme, Preis, Registrierung und Storno werden jeweils mit Quelle und Freigabe belegt. Die Gültigkeit schließt beide Grenztage ein.
2. Jeder Fahrer muss alle Grenzen erfüllen. Gruppengröße, Exklusivität und verfügbare Plätze sind getrennte Bedingungen.
3. Der Aufrufer muss eine aktuelle Auskunft für das gewählte Zeitfenster liefern. Das Modul vergleicht Produkt, Tag, Anzahl und Geldbeträge. Es fragt selbst keine Daten ab. Bei geänderter Auswahl oder veralteter Auskunft muss die Prüfung neu beginnen.
4. Nur `vergleich-moeglich` erlaubt den weiteren Vergleich. Jeder andere Status sperrt die Empfehlung. Bei fehlenden Angaben fragen wir gezielt nach, bei offenen Regeln bieten wir Kontakt an. Bei fehlenden Plätzen kann der Gast einen anderen Termin prüfen.
5. Eine verbindliche Buchung setzt eine Bestätigung im Buchungssystem voraus. Weder der Vergleich noch eine Fahrerregistrierung lösen sie aus.

## Nachweis

`node --test tests/repository.test.mjs tests/angebotspruefung.test.mjs` prüft die Dateiauswahl, lokale Links und die [synthetischen Beispiele](../tests/angebotspruefung.test.mjs). Die Testwerte sind frei erfunden. Der Abgleich mit Checkout und Bestätigung erfolgt erst in einer getrennten Testumgebung. Kundendaten, Produktkonfigurationen und interne Befunde gehören nicht in öffentliche Testberichte.
