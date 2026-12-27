# Datenquellen für das Logistik Reporting

Stand: 27. Dezember 2026. Recherchekatalog mit zehn Kandidaten. **Status aller Quellen: recherchiert, noch nicht für die Projektübernahme freigegeben.** Vor Import und öffentlicher Portfolio-Nutzung prüft der Agent für Nutzungsrechte den konkreten Datensatz, Lizenzbeleg und geplanten Verwendungszweck. Die Daten wurden für diesen Katalog nicht heruntergeladen oder auf Spaltenebene validiert.

| Nr. | Datensatz und Quelle | Mögliche KPI und Eignung | Dokumentierte Rechte und offene Punkte |
| --- | --- | --- | --- |
| 1 | [Olist Brazilian E-Commerce Public Dataset](https://www.kaggle.com/olistbr/brazilian-ecommerce), Kaggle/Olist | Liefertermintreue, Lieferdauer, Frachtkosten je Bestellung. **Sehr hoch** für ein operatives Dashboard. | CC BY-NC-SA 4.0 laut Datenseite. Portfolio und Weitergabe abgeleiteter Daten wegen NC/SA gesondert prüfen. Anonymisierte Geschäftsdaten enthalten Orts- und Bewertungsinformationen. |
| 2 | [DataCo SMART SUPPLY CHAIN FOR BIG DATA ANALYSIS, Version 5](https://data.mendeley.com/datasets/8gx2fvg2k6/5), Mendeley Data | Lieferverzug, Auftrags- und Versandmengen, Transportarten. **Sehr hoch** für Dashboard und ML-Prognose. | CC BY 4.0 laut Quellseite. Enthält strukturierte Daten und Clickstream-Datei. Personen- oder Kundenfelder vor Verwendung gesondert sichten. |
| 3 | [Online Retail II](https://archive.ics.uci.edu/dataset/502/online%2Bretail%2Bii), UCI | Auftragsvolumen, Artikelmengen, Stornierungen, saisonale Nachfrage. **Hoch** für Nachfrage- und Kapazitätsplanung. | CC BY 4.0 laut UCI. CustomerID nur soweit erforderlich verwenden. Keine Liefer- oder Lagerzeiten vorhanden, daher keine Liefertermintreue daraus ableiten. |
| 4 | [Last-Mile Delivery GPS Dataset](https://zenodo.org/records/21717592), Zenodo | Tourenverlauf, Stopps, Zeitfenster und mögliche Zustellleistung. **Hoch** für Transportanalyse. | CC BY 4.0 laut Zenodo. GPS-Daten und Auftragsdatei vor öffentlicher Darstellung auf sensible Ortsbezüge prüfen. |
| 5 | [WarehouseGame Dataset, Version 2026](https://zenodo.org/records/21341304), Zenodo | Kommissionierdauer, Fehler, abgeschlossene Aufgaben. **Mittel** für Lager-Dashboard und ML-Demonstration. | CC BY 4.0 laut Zenodo. Simulations- und Trainingsdaten von Teilnehmenden, daher kein Beleg für reale Lagerleistung. |
| 6 | [Smart Parcel Locker Site Suitability Data](https://zenodo.org/records/19607672), Zenodo | Standortbewertung und räumliche Abdeckung. **Mittel** für strategische Planung. | CC BY 4.0 laut Zenodo. GeoJSON; für operative Zustell-KPIs allein nicht ausreichend. |
| 7 | [Freight Analysis Framework](https://catalog.data.gov/dataset/freight-analysis-framework), US Department of Transportation | Frachtmenge, Wert und Tonnenkilometer nach Region und Verkehrsträger. **Mittel** als Markt- und Kapazitätskontext. | Katalog verweist auf US Government Works. Aggregierte US-Daten, keine internen Aufträge oder Liefertermine. |
| 8 | [Pocket Guide to Transportation – Moving Goods](https://catalog.data.gov/dataset/pocket-guide-to-transportation-moving-goods-updated), US Bureau of Transportation Statistics | Entwicklung von Tonnage, Wert und Tonnenkilometern. **Mittel** als Branchenvergleich. | Katalog verweist auf US Government Works. Aggregierte Kennzahlen mit anderer Granularität als operative Daten. |
| 9 | [Great Lakes St. Lawrence Seaway Performance](https://catalog.data.gov/dataset/great-lakes-st-lawrence-seaway-performance), US Bureau of Transportation Statistics | Monatliche Schiffspassagen und Gütertonnage. **Niedrig bis mittel**, falls Seefracht im Projekt relevant wird. | Katalog verweist auf US Government Works. Regionale Spezialisierung; keine Verknüpfung zu Olist oder DataCo annehmen. |
| 10 | [Containerized Exports at US Ports](https://catalog.data.gov/dataset/containerized-exports-at-us-ports), US Bureau of Transportation Statistics | Containerisierte Exportmengen nach Hafen und Warengruppe. **Niedrig bis mittel** als Hafen- oder Branchenkontext. | Katalog verweist auf US Government Works. Aggregierte US-Exportdaten, kein operativer Einzelauftragsdatensatz. |

## Empfehlung für die erste Datenprüfung

1. **Olist** und **DataCo** für Liefer- und Auftrags-KPIs vergleichen. Olist besitzt eine restriktivere NC-SA-Lizenz. DataCo erfordert eine sorgfältige Sichtung der enthaltenen Felder.
2. **Online Retail II** für Nachfrageprognosen ergänzen, falls die Projektfrage Kapazitätsplanung umfasst.
3. **Last-Mile Delivery GPS** oder **WarehouseGame** nur für einen getrennten Transport- bzw. Lager-Prototyp nutzen. Kennzahlen aus verschiedenen Unternehmen und Simulationen dürfen nicht zu einer fiktiven Gesamtleistung zusammengeführt werden.
4. Die US-Verkehrsdaten als externe Kontextansicht behandeln. Ihre Granularität unterscheidet sich von Auftragsdaten.

## Prüfschritte vor Übernahme

- Lizenzseite, Version und Abrufdatum archivieren; Namensnennung und eventuelle Share-Alike-Auflagen festhalten.
- Tatsächliche Dateien, Spalten, fehlende Werte und Zeiträume prüfen.
- Personen-, Kunden- und Standortdaten für Portfolio-Veröffentlichung gesondert beurteilen.
- Für jede geplante KPI belegen, welche Spalten sie tatsächlich tragen.
- Erst nach dokumentierter Rechtefreigabe und Datenqualitätsprüfung importieren.
