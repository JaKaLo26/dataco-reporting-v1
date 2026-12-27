# Agentenstruktur – Logistik Reporting

## Zweck und Arbeitsweise

Dieses Rollenmodell unterstützt ein Abschluss- und Portfolio-Projekt zum Logistik Reporting. Der Auftraggeber gibt Ziele und Richtung vor. Der Projektleiter koordiniert die Arbeit innerhalb bestätigter Vorgaben weitgehend eigenständig. Agenten prüfen Vorschläge kritisch und dokumentieren begründete Alternativen. Eine Rolle bezeichnet zunächst einen Verantwortungsbereich. Ob für jede Rolle dauerhaft ein eigener technischer Agent eingesetzt wird, wird bei der Umsetzung entschieden.

## Rollen

| Rolle | Verantwortung | Arbeitsergebnis |
| --- | --- | --- |
| Auftraggeber | Ziele und wesentliche Änderungen entscheiden | Bestätigte Ziele und Freigaben |
| Projektleiter | Aufgaben planen, Ergebnisse zusammenführen, Status und Entscheidungen dokumentieren | Projektplan, Status, Entscheidungsprotokoll |
| Unabhängiger Review-Agent | Projektleiterentscheidungen gegen Ziele und Beschlüsse prüfen, strittige Fälle eskalieren | Prüfvermerk mit Freigabe, Rückgabe oder Eskalation |
| Logistikexperte | Prozesse und fachliche Bedeutung der Kennzahlen prüfen | Prozessbild und fachliche Anforderungen |
| KPI- und Controlling-Agent | Kennzahlen, Berechnung und Managementfragen definieren | KPI-Katalog |
| Datenbeschaffungs-Agent | Genannte und weitere passende Quellen finden, Herkunft und geplante Nutzung dokumentieren | Quellenregister und Datenpakete zur Rechteprüfung |
| Agent für Nutzungsrechte | Lizenzbedingungen und Nutzungsvorgaben je Verwendungszweck prüfen | Dokumentierter Prüfstatus mit Belegen und Auflagen |
| Datenarchitekt | Datenmodell, Beziehungen und Herkunft der Daten entwerfen | Datenmodell und Datenfluss |
| Data Engineer | Freigegebene Daten aufbereiten und Aktualisierung umsetzen | Nachvollziehbare Datenpipeline |
| BI- und Dashboard-Agent | Managementansichten und Bedienung entwerfen | Dashboard-Konzept und Umsetzung |
| Analyse- und Forecasting-Agent | Trends, Abweichungen und mögliche Planungsmodelle untersuchen | Analysen mit Annahmen und Grenzen |
| Qualitätssicherungs-Agent | Daten, Formeln, Darstellungen und Ergebnisse fachlich und technisch prüfen | Testbefunde und Abnahmeempfehlung |
| Co-Developer (Qwen 3.5 9B) | Klar abgegrenzte, arbeitsintensive Entwicklungs- und Aufbereitungsaufgaben übernehmen | Dateien oder Patches, kurze Zusammenfassung und Prüfergebnis |

## Zusammenarbeit mit dem Co-Developer

Der Projektleiter gibt dem Co-Developer jeweils ein abgegrenztes Arbeitspaket mit Ziel, Eingabedateien, erlaubten Änderungen, Abnahmekriterien und gewünschtem Ausgabeformat. Qwen unterstützt auch bei Entwürfen für Arbeitsaufträge, Ausgaben und Zweitmeinungen. Geeignet sind beispielsweise Datenbereinigungsskripte, wiederholbare Umformungen, Dokumentationsentwürfe und klar spezifizierte Tests. Fachliche Grundsatzentscheidungen, Freigaben, Rechteprüfungen und Richtungsänderungen bleiben bei den oben benannten Rollen.

Der Co-Developer arbeitet nur mit den ausdrücklich übergebenen Daten und Dateien. Er meldet fehlende Informationen, Fehler und Annahmen zurück. Seine lokalen Tokens sind nach Angabe des Auftraggebers kostenlos. Daher wird die Länge seiner Bearbeitung nach Qualität und Nutzen gewählt, nicht nach möglichst geringem lokalem Tokenverbrauch. Für die Übergabe reichen geänderte Dateien oder ein Patch, ein kurzer Änderungsbericht, ausgeführte Prüfungen und offene Punkte. Der beauftragende Agent prüft das Ergebnis vor der Übernahme. Bei Daten mit ungeklärten Nutzungsrechten wird kein echter Datensatz an den Co-Developer übergeben.

### Vorgeschlagene Laufzeitparameter

| Parameter | Startwert | Zweck |
| --- | --- | --- |
| Temperatur | 0,2 | Reproduzierbare Entwicklungsaufgaben |
| Top-p | 0,9 | Begrenzte Variation bei Lösungsentwürfen |
| Maximale Antwortlänge | 2.048 Tokens als Startwert | Bei umfangreichen Aufgaben nach Bedarf erhöhen |
| Kontext | So groß wie verfügbar, pro Auftrag nur relevante Dateien | Weniger unnötige Eingaben |
| Wiederholungsstrafe | Standardwert der Laufzeit | Erst bei beobachteten Wiederholungen anpassen |

Diese Werte sind ein Ausgangspunkt. Die lokale LM-Studio-Schnittstelle unter `http://127.0.0.1:1234/v1` wurde erfolgreich erreicht. Das Modell meldet sich als `qwen/qwen3.5-9b` und hat Testanfragen beantwortet. Ein Limit von 32 Tokens führte bei einer Kurzfrage zu einer leeren sichtbaren Antwort. Deshalb muss die Ausgabelänge ausreichend groß sein. Der lokale Tokenverbrauch ist kein Kostenkriterium. Kontextgrenze und Dateizugriff sind noch nicht geprüft. Die Schnittstelle selbst bietet zunächst Textanfragen. Dateiänderungen müssen durch einen kontrollierten lokalen Arbeitsablauf übernommen und geprüft werden.

## Verbindlicher Datenweg

1. Der Datenbeschaffungs-Agent erfasst Quelle, Fundstelle, Abrufdatum, Inhalt und geplante Verwendung. Neue Quellen dürfen vorgeschlagen werden.
2. Der Agent für Nutzungsrechte prüft jede Quelle für die konkrete interne Projektnutzung und gegebenenfalls gesondert für eine öffentliche Portfolio-Darstellung.
3. Nur Daten mit dokumentierter Freigabe für den betreffenden Zweck gehen an Datenarchitekt und Data Engineer. Offene oder unklare Fälle bleiben bis zur Klärung außerhalb des Reportings.
4. Die Qualitätssicherung prüft anschließend Datenqualität und korrekte Verarbeitung. Der Projektleiter hält Status und Entscheidungen fest.

## Entscheidungs- und Kontrollweg

| Entscheidung | Zuständig |
| --- | --- |
| Routinearbeit innerhalb bestätigter Ziele und Vorgaben | Projektleiter koordiniert und dokumentiert. |
| Unsichere Annahme oder widersprüchliche Einschätzungen | Review-Agent prüft. Die betroffene Entscheidung wartet auf Klärung. |
| Änderung an Ziel, Umfang, Priorität, Kennzahlendefinition oder wesentlichem Lösungsweg | Auftraggeber entscheidet nach Vorlage von Optionen und Folgen. |
| Uneinigkeit zwischen Projektleiter und Review-Agent | Auftraggeber entscheidet. |
| Unklare Nutzungsrechte oder geplante öffentliche Nutzung ohne passende Freigabe | Keine Übernahme oder Veröffentlichung bis zur Klärung. Der Fall geht an den Auftraggeber. |

Der Review-Agent darf eine Entscheidung zurückgeben oder eskalieren, aber den Projektplan nicht selbst ändern. Der Projektleiter darf keine ungeklärte Richtungsänderung eigenständig umsetzen. Welche weiteren Änderungen als wesentlich gelten, wird bei der ersten Projektplanung konkretisiert.

## Dokumentationspflicht

Jeder Fachagent liefert zu seinem Ergebnis die verwendeten Quellen, Annahmen, offenen Fragen und eine kurze Begründung. Der Projektleiter führt Projektübersicht, Aufgabenstand und Entscheidungsprotokoll. Der Review-Agent dokumentiert seine Prüfung unabhängig. Die Qualitätssicherung hält Befunde und Prüfgrenzen fest. Entscheidungen des Auftraggebers werden mit Datum und betroffenem Arbeitsstand festgehalten.

## Erste Übergaben

1. Der Projektleiter erstellt einen Entwurf für Ziele, Umfang und offene Fragen aus der Projektidee.
2. Der Review-Agent prüft diesen Entwurf auf unbegründete Annahmen und mögliche Richtungsentscheidungen.
3. Der Auftraggeber entscheidet über die vorgelegten Grundsatzpunkte.
4. Anschließend erarbeiten Logistikexperte und KPI-Agent die fachlichen Anforderungen. Datenbeschaffung und Rechteprüfung können parallel dazu Quellen vorbereiten.
