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
- Summe `Sales`: 36.784.735,0134 als Betrag vor Rabatt über alle Bestellstatus; die Quellwährung und realisierter Umsatz sind nicht belegt. Das Feld `Order Item Total` summiert sich auf 33.054.402,38 nach Rabatt.
- 7.754 Zeilen haben `Delivery Status = Shipping canceled` und gehen nicht in Verspätungsquote oder Versanddauern ein.
- Positionsquote `Late_delivery_risk = 1` unter den 172.765 nicht stornierten Positionen: 57,2900 % (98.977 / 172.765). Unter allen Positionen wären es 54,8291 %.
- Mittelwert `Days for shipping (real)` unter nicht stornierten Positionen: 3,4986 Tage; geplant: 2,9331 Tage.
- Die zusätzliche Ansicht „Nur COMPLETE/CLOSED“ umfasst 79.107 Positionen aus 28.965 Bestellungen. Sie schließt 101.412 Positionen anderer Bestellstatus aus. Darin beträgt die Verspätungsquote 45.308 / 79.107 = 57,2743 %. Der `Sales`-Betrag vor Rabatt beträgt 16.117.939,12.

**Projektentscheidung zur Anzeige:** Geldbeträge aus `Sales` und `Order Item Discount` werden als **€** dargestellt. Die DataCo-Datei liefert keine Währungsangabe; EUR ist eine Annahme des Auftraggebers. Es findet keine Umrechnung statt. Die Herkunft dieser Annahme muss bei einer späteren Verwendung der Ergebnisse mit angegeben werden.
- Die Bestellungszahl kann nach Versandart, Markt und Bestellregion additiv aufgeteilt werden. Abteilung und Kategorie enthalten Mehrfachzuordnungen pro Bestellung und sind für diesen KPI deaktiviert.

Der Datensatz enthält Kunden-, Adress- und Kontaktfelder. Diese Dateien stehen ausschließlich lokal unter `data/` und sind in `.gitignore` ausgeschlossen. Im Anwendungsspeicher bleiben nur die benötigten KPI-, Filter- und Gruppierungsspalten. Die Prozentangaben sind rechnerische Beiträge, keine kausalen Effekte. Die `Late_delivery_risk`-Quote bezieht sich auf Auftragspositionen, nicht auf eindeutig gezählte Bestellungen. Auch nicht stornierte Positionen können einen offenen `Order Status` haben; die Quote ist daher keine abschließende Zustellquote.
