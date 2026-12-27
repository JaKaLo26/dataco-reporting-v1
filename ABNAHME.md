# Abnahme DataCo Reporting 1.0

Stand: 27. Dezember 2026. Die Rollen KPI/Controlling, Datenarchitektur/Nutzungsrechte und unabhängige Qualitätssicherung haben die Anwendung nach dem ersten GitHub-Upload geprüft. Für diese Abnahme wurde **kein LM Studio** verwendet. Die Rollen überprüften den lokalen Code, die echte lokale CSV, die Feldbeschreibung, GitHub-Dateiliste und ausführbare Tests.

## Befunde und Korrekturen

| Befund | Korrektur |
| --- | --- |
| 7.754 `Shipping canceled`-Positionen wurden bei der Verspätungsquote als nicht verspätet gezählt. | Liefer-KPI schließen Stornos aus. Die Quote ist nun 98.977 / 172.765 = 57,2900 %. |
| `Sales` wurde als Umsatz bezeichnet, obwohl es vor Rabatt ist und auch offene, stornierte und verdächtige Bestellungen umfasst. | KPI heißt „Sales vor Rabatt“ und zeigt den Geltungsbereich. Die Währung bleibt offen. |
| Die Mengenkennzahl hieß „Verkaufte Stückzahl“, obwohl alle Bestellstatus enthalten sind. | KPI heißt „Positionsmenge“ und zeigt den Geltungsbereich. |
| Bei abweichendem CSV-Pfad meldete die Herkunft den falschen Dateinamen; ein fehlender expliziter Pfad löste eine Demo aus. | Herkunft verwendet den tatsächlichen Dateinamen; ein fehlender Pfad liefert HTTP 503. |
| Leeren der KPI-Suche setzte die Auswahl zurück; Gruppen zeigten nicht den gültigen Nenner. | Suche behält die Auswahl; jede Gruppe zeigt Zähler, Nenner, Gruppenwert und Zeilenzahl. |

## Prüfergebnis

- KPI/Controlling: korrigierte Formeln, Gruppierung und Prozentbeiträge am echten CSV geprüft; fachliche Abnahme erteilt.
- Datenarchitektur/Nutzungsrechte: 180.519 Zeilen, 53 Spalten, Prüfsummen, Feldzuordnung und Ausschluss der Rohdaten aus Git geprüft; Datenabnahme erteilt.
- Qualitätssicherung: zwölf automatisierte Tests einschließlich des Bestellstatus-Filters, HTTP-API mit echtem und synthetischem CSV, Fehlerfall für fehlenden Pfad und JavaScript-Syntax geprüft. In der neuen Ansicht wurden 28.965 Bestellungen und 101.412 ausgeschlossene Positionen am echten CSV bestätigt.

Die fachliche Zweitmeinung mit LM Studio ist separat in `LM_STUDIO_REVIEW.md` dokumentiert und zählt nicht als diese Abnahme. Ein Browser-Rendering wurde in dieser Umgebung nicht geprüft.

Nach dieser Abnahme legte der Auftraggeber EUR als Währung für die **Anzeige** fest. Die Quelldatei belegt EUR nicht; die Zahlen werden unverändert mit dem Zeichen € dargestellt.
