# DataCo Reporting 1.0

Lokales Reporting für den Datensatz **DataCo SMART SUPPLY CHAIN FOR BIG DATA ANALYSIS**. Acht vorgegebene KPI sind suchbar und nach Versandart, Markt, Bestellregion, Abteilung oder Kategorie aufschlüsselbar. Jahr, Versandart, Markt und Bestellstatus können gefiltert werden. Die Ansicht zeigt die verwendeten Spalten, gefilterte Zeilen und den prozentualen Beitrag jeder Gruppe. Zähler, Nenner und Zeilenzahl je Gruppe sind über „Zähler, Nenner und Zeilen anzeigen“ optional einblendbar.

Die rollenbasierte Abnahme ohne LM Studio ist in [ABNAHME.md](ABNAHME.md) dokumentiert.

## Start

Node.js 20 oder neuer:

```powershell
node --test
node server.js
```

Im Browser `http://127.0.0.1:3000` öffnen. Ohne Originaldatei startet die Anwendung mit sechs **synthetischen Demo-Zeilen**. Für echte Daten die Datei `DataCoSupplyChainDataset.csv` unter `data/` ablegen und den Server neu starten. Alternativ einen absoluten Pfad über `DATACO_CSV` setzen. Der Ordner `data/` wird nicht eingecheckt, da der Datensatz Kunden- und Kontaktfelder enthalten kann. Die Anwendung liest nur benötigte KPI- und Gruppierungsspalten in den Arbeitsspeicher; die Originaldatei wird nicht über HTTP ausgegeben. Der Server lauscht nur auf `127.0.0.1`.

Die Feldbeschreibung `DescriptionDataCoSupplyChain.csv` kann zur fachlichen Prüfung ebenfalls lokal in `data/` liegen. Die aktuelle Version liest sie noch nicht automatisch ein.

## Ansicht ohne offene Bestellungen

Im Feld **Bestellstatus** kann zwischen „Alle Bestellstatus“ und „Nur COMPLETE/CLOSED“ gewechselt werden. Die zweite Ansicht lässt `PENDING`, `PENDING_PAYMENT`, `PROCESSING`, `ON_HOLD`, `PAYMENT_REVIEW`, `SUSPECTED_FRAUD` und `CANCELED` aus sämtlichen KPI-Berechnungen weg. Die Herkunftsansicht zeigt, wie viele Positionen dadurch ausgeschlossen wurden und nennt `Order Status` als verwendete Spalte. `COMPLETE` und `CLOSED` sind die beiden im Datensatz als abgeschlossen bezeichneten Statuswerte; dies allein belegt noch keinen realisierten Umsatz oder eine vollständig zugestellte Bestellung. Ohne ausdrückliche Auswahl bleibt die Ansicht „Alle Bestellstatus“ aktiv.

## Kennzahlen und Beitrag

| Kennzahl | Berechnung | Beitrag je Gruppe |
| --- | --- | --- |
| Auftragspositionen | Anzahl Zeilen | Zeilen der Gruppe / alle Zeilen |
| Bestellungen | Anzahl eindeutiger `Order Id` | Bestellungen der Gruppe / alle Bestellungen |
| Sales vor Rabatt | Summe `Sales` über gewählte Bestellstatus | Sales der Gruppe / gesamte Sales-Summe |
| Positionsmenge | Summe `Order Item Quantity` über gewählte Bestellstatus | Menge der Gruppe / Gesamtmenge |
| Rabattvolumen | Summe `Order Item Discount` | Rabatt der Gruppe / Gesamtrabatt |
| Verspätungsquote | `Late_delivery_risk = 1` / gültige, nicht stornierte Positionen | Verspätete Positionen der Gruppe / alle verspäteten Positionen |
| Mittlere tatsächliche Versanddauer | Summe `Days for shipping (real)` / gültige, nicht stornierte Positionen | Tagessumme der Gruppe / gesamte Tagessumme |
| Mittlere geplante Versanddauer | Summe `Days for shipment (scheduled)` / gültige, nicht stornierte Positionen | Tagessumme der Gruppe / gesamte Tagessumme |

Bei der Verspätungsquote zeigt die Grafik den Anteil einer Gruppe an **allen verspäteten Positionen**; dies ist kein Einfluss auf die Quote. Bei Durchschnittswerten zeigt sie den Anteil an der **gesamten Tagessumme**. Dieser Anteil zerlegt den Gesamtmittelwert rechnerisch, hängt aber auch von der Gruppengröße ab. Die Gruppenkennzahl wird daneben angezeigt. Bei Zähler null ist ein Prozentbeitrag undefiniert. Der KPI „Bestellungen“ kann im echten Datensatz nicht nach Abteilung oder Kategorie aufgeteilt werden, da Bestellungen dort mehrfach zugeordnet sind; diese Gruppierungen sind in der Auswahl deaktiviert. Für positionenbezogene Kennzahlen bleiben sie nutzbar. Fehlende und ungültige Zahlen werden aus den jeweiligen Nennern ausgeschlossen. Die Daten sind auf Auftragspositions-Ebene; die Verspätungsquote ist folglich eine **Positionsquote**. `Shipping canceled` wird aus Verspätungsquote und Versanddauern ausgeschlossen. Ohne Bestellstatus-Filter können die verbleibenden Positionen noch einen offenen Bestellstatus haben. `Sales` ist ein Betrag vor Rabatt und enthält die gewählten Bestellstatus. Es handelt sich nicht um nachgewiesenen realisierten Umsatz.

**Währung:** Auf Entscheidung des Auftraggebers werden `Sales` und `Order Item Discount` in **€** angezeigt. Die Quelldatei nennt keine Währung. EUR ist daher eine Projektannahme und keine verifizierte Eigenschaft der DataCo-Daten; die Beträge werden nicht umgerechnet.

## Datenquelle und Grenzen

Fabian Constante, Fernando Silva und António Pereira, [DataCo SMART SUPPLY CHAIN FOR BIG DATA ANALYSIS, Version 5](https://data.mendeley.com/datasets/8gx2fvg2k6/5), DOI 10.17632/8gx2fvg2k6.5, **CC BY 4.0**. Die CSV und Feldbeschreibung wurden für diesen Testlauf lokal geladen und die acht KPIs auf 180.519 Positionen berechnet. Einzelheiten zur konkreten Downloadquelle, Prüfsumme und Datenqualität stehen in [DATENPROVENIENZ.md](DATENPROVENIENZ.md). `Sales` und `Order Item Discount` tragen im Datensatz keine in dieser Anwendung verifizierte Währungsangabe. Die Anwendung wertet keine Clickstream-Datei aus.

## LM Studio

Die bestehende lokale Zusammenarbeit unter `agenten/` verwendet `http://127.0.0.1:1234/v1` und `qwen/qwen3.5-9b`. Eine fachliche Zweitprüfung wurde durchgeführt und in [LM_STUDIO_REVIEW.md](LM_STUDIO_REVIEW.md) dokumentiert. Die spätere unabhängige Abnahme erfolgt ohne LM Studio. Das Dashboard selbst benötigt LM Studio nicht, damit Berechnung und Rechenweg deterministisch bleiben.
