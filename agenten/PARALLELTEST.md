# Paralleltest mit LM Studio

Drei Anfragen wurden gleichzeitig über `/v1/chat/completions` an `qwen/qwen3.5-9b` gesendet. Jede Anfrage enthielt eine andere Systemanweisung aus `rollen.json` und einen eigenen Testcode.

| Rolle | Testcode | Dauer | Ergebnis |
| --- | --- | ---: | --- |
| KPI | PAR-KPI-01 | 79,2 s | Vollständige Antwort, `finish_reason=stop` |
| Logistik | PAR-LOG-01 | 121,1 s | Vollständige Antwort, `finish_reason=stop` |
| Review | PAR-REV-01 | 124,1 s | Vollständige Antwort, `finish_reason=stop` |

Alle drei Aufträge wurden angenommen und mit passendem Testcode beantwortet. Der Test belegt gleichzeitiges Einsenden und erfolgreiche Verarbeitung. Ob LM Studio die Modellberechnung tatsächlich parallel oder teilweise nacheinander ausführte, lässt sich aus diesen API-Antworten nicht sicher bestimmen.

Qualitätsbefund: Der Review-Agent erkannte die erforderliche Eskalation an den Auftraggeber, erfand aber zusätzlich ein Change Control Board und einen Vertragsbezug, die im Projekt nicht festgelegt sind. Seine Antwort braucht daher fachliche Prüfung. Die beiden anderen Antworten waren für die Testaufträge brauchbar. Dieser Test prüfte keine Dateizugriffe und keine automatische Übernahme von Ergebnissen.
