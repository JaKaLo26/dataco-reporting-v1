# Lokale Agenten mit Qwen

Die Datei `rollen.json` enthält die Rollenanweisungen. `agentenlauf.ps1` sendet einen abgegrenzten Auftrag an das lokale Modell `qwen/qwen3.5-9b` in LM Studio. Eine Python-Variante liegt ebenfalls bei. Jeder Lauf wird unter `laeufe/` mit Auftrag, Antwort, Tokenverbrauch und Status gespeichert. Der Anfangsstatus einer Antwort ist `antwort_erhalten`. Eine Antwort ist damit noch nicht fachlich freigegeben.

Beispiel in PowerShell aus dem Projektordner:

```powershell
./agenten/agentenlauf.ps1 -Action run -Role kpi -TaskFile auftrag.txt -ContextFile PROJEKTIDEE.md
./agenten/agentenlauf.ps1 -Action review -RunId LAUF-ID -Status geprueft -Note "Definition und Annahmen geprüft"
```

Weitere Prüfstatus sind `zurueckgegeben` und `eskaliert`. Eine Review-Markierung dokumentiert die Prüfung. Sie ersetzt keine Entscheidung des Auftraggebers. Änderungen an Zielen, Umfang, Prioritäten, Kennzahlendefinitionen und wesentlichen Lösungswegen gehen weiterhin an ihn. Für Datenquellen gilt vor einer Übernahme die gesonderte Rechteprüfung. Der Ablauf überträgt nur die ausdrücklich angegebenen Kontextdateien an LM Studio und schreibt Modellantworten nicht automatisch in Projektdateien.
