# Detailvergleich der zwei Datenquellen

## Entscheidungskriterien

| Kriterium | Olist | DataCo |
| --- | --- | --- |
| Schwerpunkt | E-Commerce-Bestellungen und Zustellung an Kunden | Breitere Lieferkette mit Aufträgen, Versand und weiteren Geschäftsgrößen |
| Operative KPI | Liefertermintreue, Lieferdauer, Frachtwert, Auftragsstatus | Lieferverzug, Versanddauer gegenüber Planung, Versandart, Auftrags- und Umsatzgrößen |
| ML-Aufgabe | Verzugsprognose oder Prognose der Lieferdauer möglich | Verzugsprognose naheliegend; Zielvariable und Datenleckage müssen sorgfältig geprüft werden |
| Datenmodell | Mehrere verknüpfte Tabellen, unter anderem Bestellungen und Positionen | Strukturierte CSV plus separate Feldbeschreibung und Clickstream-Datei |
| Dokumentierte Lizenz | CC BY-NC-SA 4.0 | CC BY 4.0 |
| Portfolio-Frage | Nichtkommerzielle Nutzung und Weitergabe abgeleiteter Daten unter gleichen Bedingungen prüfen | Namensnennung und Kennzeichnung von Änderungen erforderlich |
| Datenschutz | Anonymisierte Geschäftsdaten; Orts- und Bewertungsfelder sichten | Kunden- und Kontaktfelder vor Nutzung und Veröffentlichung ausschließen oder minimieren |
| Eignung als erster Prototyp | Sehr gut für ein gut verständliches Zustell-Dashboard | Sehr gut für ein breiteres Logistik- und ML-Projekt |

## Konkrete KPI-Entwürfe

**Olist:** Anteil pünktlich zugestellter Bestellungen, durchschnittliche Dauer von Bestellung bis Zustellung, Frachtwert je Bestellung und Stornoquote. Für den ersten KPI muss eine Bestellung genau einmal gezählt werden, obwohl sie mehrere Positionen enthalten kann. Die genaue Behandlung fehlender Lieferdaten und des geschätzten Liefertermins ist fachlich festzulegen.

**DataCo:** Anteil verspäteter Lieferungen, tatsächliche gegenüber geplanter Versanddauer, Auftragsvolumen nach Versandart und mögliche Kosten- oder Margenkennzahlen. Für eine Verzugsprognose dürfen Felder, die erst nach der Lieferung bekannt sind, nicht als Eingabe verwendet werden. Die Granularität pro Auftrag oder Auftragsposition ist vor Berechnungen zu prüfen.

## Offene Prüfung vor Auswahl und Import

1. Originaldateien und Feldbeschreibungen herunterladen und tatsächliche Spalten, Wertebereiche, Fehlwerte und Granularität prüfen.
2. Lizenzbedingungen für interne Projektarbeit und öffentliche Portfolio-Darstellung getrennt dokumentieren.
3. Besonders bei DataCo Personen- und Kontaktfelder prüfen und für das Reporting möglichst weglassen.
4. Festlegen, ob das Projekt primär ein Zustell-Dashboard oder eine breitere Lieferketten-Analyse mit ML-Prognose zeigen soll.

## Vorläufige Einschätzung

Olist ist für eine klar erzählbare Zustellgeschichte geeigneter. DataCo bietet mehr Ansatzpunkte für Lieferketten-KPI und eine ML-Aufgabe. Die Entscheidung bleibt beim Auftraggeber. Bislang wurden keine Rohdaten ins Projekt übernommen.

## Quellen

- Olist: https://www.kaggle.com/olistbr/brazilian-ecommerce
- DataCo Version 5: https://data.mendeley.com/datasets/8gx2fvg2k6/5
- CC BY-NC-SA 4.0: https://creativecommons.org/licenses/by-nc-sa/4.0/deed.de
- CC BY 4.0: https://creativecommons.org/licenses/by/4.0/deed.de
