# Datenprovenienz und Teststand

Stand: 27. Dezember 2026. Zielquelle: [Constante, Silva und Pereira, DataCo SMART SUPPLY CHAIN FOR BIG DATA ANALYSIS, Version 5](https://data.mendeley.com/datasets/8gx2fvg2k6/5), DOI 10.17632/8gx2fvg2k6.5, Lizenz CC BY 4.0. Die direkte Dateiadresse auf Mendeley antwortete in dieser Umgebung mit HTTP 403. Für den lokalen Test wurden deshalb die strukturierten Daten und die Feldbeschreibung aus einem [öffentlich zugänglichen GitHub-Release](https://github.com/trquanganhng/DataCoSupplyChain/releases/tag/Download) geladen. Die Downloadquelle ist ein Spiegel, keine vom Projekt behauptete Originalveröffentlichung.

| Lokale Datei | Bytes | SHA-256 |
| --- | ---: | --- |
| `DataCoSupplyChainDataset.csv` | 95.910.149 | `fa6d022ed437155e1a2f0378710602848703c8a7f203f7ff5d77805bf8480aa6` |
| `DescriptionDataCoSupplyChain.csv` | 3.444 | `9828e34669bd6d77e3b4463364cc44a5d52446b5e246fc258758cfe592566c4b` |

Die SHA-256-Prüfsumme der Hauptdatei stimmt mit einer [unabhängigen Dateireferenz](https://huggingface.co/idoyaaran/dataco-supply-chain-model/blob/main/DataCoSupplyChainDataset.csv) überein. Das beweist die Übereinstimmung mit dieser Kopie, aber keinen direkten Abgleich mit der auf Mendeley liegenden Datei.

## Beobachteter Datenstand

- 180.519 Datenzeilen und 53 Spalten; die CSV-Zeilen enthalten jeweils 53 Felder.
- Jahre in `order date (DateOrders)`: 2015 bis 2018. Die Zeilenzahlen je Jahr sind 62.650, 62.550, 53.196 und 2.123; 2018 ist daher für einen direkten Jahresvergleich zu kurz.
- 65.752 eindeutige `Order Id`.
- Summe `Sales`: 36.784.735,0134 als Geldbetrag; die genaue Währung ist nicht belegt.
- Positionsquote `Late_delivery_risk = 1`: 54,8291 %.
- Mittelwert `Days for shipping (real)`: 3,4977 Tage; geplant: 2,9318 Tage.
- Die Bestellungszahl kann nach Versandart, Markt und Bestellregion additiv aufgeteilt werden. Abteilung und Kategorie enthalten Mehrfachzuordnungen pro Bestellung und sind für diesen KPI deaktiviert.

Der Datensatz enthält Kunden-, Adress- und Kontaktfelder. Diese Dateien stehen ausschließlich lokal unter `data/` und sind in `.gitignore` ausgeschlossen. Im Anwendungsspeicher bleiben nur die benötigten KPI-, Filter- und Gruppierungsspalten. Die Prozentangaben sind rechnerische Beiträge, keine kausalen Effekte. Die `Late_delivery_risk`-Quote bezieht sich auf Auftragspositionen, nicht auf eindeutig gezählte Bestellungen.
