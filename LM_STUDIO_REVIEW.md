# LM-Studio-Zweitprüfung für Version 1.0

Am 27. Dezember 2026 wurde der KPI-Katalog samt `README.md` und `lib/report.js` an das lokal laufende Modell `qwen/qwen3.5-9b` in LM Studio übergeben. Rohdaten wurden nicht übertragen. Der erste Lauf (`20261227-175243-7f67931d`) endete am Tokenlimit ohne sichtbare Antwort und wurde zurückgegeben. Der zweite Lauf (`20261227-175535-fdc7efdb`) lieferte eine fachliche Review-Antwort; sie wurde anschließend geprüft und markiert.

| Hinweis des Modells | Prüfung und Umsetzung |
| --- | --- |
| Prozentanteile bei Durchschnitten könnten als Einfluss auf den Mittelwert missverstanden werden. | UI und README nennen jetzt ausdrücklich den Anteil an der gesamten Tagessumme und den Effekt der Gruppengröße. Die additive Zerlegung des Gesamtmittelwerts bleibt mathematisch korrekt. |
| `Sales` nennt keine verifizierte Währung. | Einheit als „Betrag, Währung offen“ gekennzeichnet. Die Kennzahl bezieht sich ausdrücklich auf das Feld `Sales`. |
| Bestellungen können mehrere Kategorien oder Abteilungen enthalten. | Am echten Datensatz bestätigt. Diese Gruppierungen sind für die Bestellungszahl deaktiviert; eine API-Anfrage erhält weiterhin eine klare Fehlermeldung. |
| Die Verspätungsquote wird auf Positionen berechnet. | Definition und Nenner geprüft; in UI und README ausdrücklich als Positionsquote beschrieben. |

Der Modelllauf ist eine Zweitmeinung, kein Beleg für ausgeführte Tests. Die tatsächlich ausgeführten Node-Tests und die Prüfung am lokalen CSV stehen separat im README und in `DATENPROVENIENZ.md`.

Spätere Projektentscheidung: Der Auftraggeber wählte EUR als **Anzeigeannahme** für Geldbeträge. Die bei dieser Zweitprüfung offene Quellwährung wurde dadurch nicht nachträglich verifiziert.
