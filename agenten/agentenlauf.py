"""Lokale, manuell gesteuerte Qwen-Aufträge über LM Studio."""

import argparse
import json
import urllib.request
import uuid
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent
RUNS = ROOT / "laeufe"
MODEL = "qwen/qwen3.5-9b"
URL = "http://127.0.0.1:1234/v1/chat/completions"
BASE = (
    "Du arbeitest am Abschluss- und Portfolio-Projekt Logistik Reporting. "
    "Bearbeite nur den Auftrag. Erfinde keine Quellen, Freigaben oder Testausführungen. "
    "Nenne Ergebnis, Begründung, Annahmen, tatsächliche Prüfungen und offene Punkte. "
    "Du kannst keine Entscheidungen des Auftraggebers ersetzen."
)


def now():
    return datetime.now(timezone.utc).isoformat()


def save(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description="Qwen-Agentenauftrag ausführen oder prüfen")
    sub = parser.add_subparsers(dest="command", required=True)
    run = sub.add_parser("run")
    run.add_argument("--role", required=True)
    run.add_argument("--task-file", required=True, type=Path)
    run.add_argument("--context-file", action="append", type=Path, default=[])
    run.add_argument("--max-tokens", type=int, default=4096)
    review = sub.add_parser("review")
    review.add_argument("run_id")
    review.add_argument("--status", required=True, choices=["geprueft", "zurueckgegeben", "eskaliert"])
    review.add_argument("--note", required=True)
    args = parser.parse_args()
    RUNS.mkdir(exist_ok=True)

    if args.command == "review":
        path = RUNS / f"{args.run_id}.json"
        record = json.loads(path.read_text(encoding="utf-8"))
        if record["status"] != "antwort_erhalten":
            raise SystemExit("Nur eingegangene Antworten können geprüft werden.")
        record["status"] = args.status
        record["review"] = {"at": now(), "note": args.note}
        save(path, record)
        print(path)
        return

    roles = json.loads((ROOT / "rollen.json").read_text(encoding="utf-8"))
    if args.role not in roles:
        raise SystemExit(f"Unbekannte Rolle: {args.role}")
    if not 128 <= args.max_tokens <= 16384:
        raise SystemExit("max-tokens muss zwischen 128 und 16384 liegen.")
    task = args.task_file.read_text(encoding="utf-8")
    contexts = [{"path": str(p.resolve()), "text": p.read_text(encoding="utf-8")} for p in args.context_file]
    run_id = datetime.now().strftime("%Y%m%d-%H%M%S") + "-" + uuid.uuid4().hex[:8]
    path = RUNS / f"{run_id}.json"
    record = {"id": run_id, "created_at": now(), "role": args.role, "model": MODEL,
              "task_file": str(args.task_file.resolve()), "task": task,
              "context_files": [item["path"] for item in contexts], "status": "angelegt",
              "review": None}
    save(path, record)
    content = task + "\n\nKontextdateien:\n" + "\n\n".join(
        f"--- {item['path']} ---\n{item['text']}" for item in contexts
    )
    payload = {"model": MODEL, "temperature": 0.2, "top_p": 0.9,
               "max_tokens": args.max_tokens,
               "messages": [{"role": "system", "content": BASE + "\nRolle: " + roles[args.role]},
                            {"role": "user", "content": content}]}
    try:
        request = urllib.request.Request(URL, data=json.dumps(payload).encode("utf-8"),
                                         headers={"Content-Type": "application/json"})
        with urllib.request.urlopen(request, timeout=300) as response:
            result = json.load(response)
        choice = result["choices"][0]
        record.update(status="antwort_erhalten", completed_at=now(),
                      answer=choice["message"].get("content", ""),
                      finish_reason=choice.get("finish_reason"), usage=result.get("usage"))
    except Exception as exc:
        record.update(status="fehler", completed_at=now(), error=str(exc))
        save(path, record)
        raise
    save(path, record)
    print(f"Auftrag {run_id} gespeichert. Status: {record['status']}. Prüfung ausstehend.")
    print(record["answer"])


if __name__ == "__main__":
    main()
