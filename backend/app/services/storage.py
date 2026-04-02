from __future__ import annotations

import json
from pathlib import Path
from uuid import uuid4

BASE_DIR = Path("backend/data")
UPLOAD_DIR = BASE_DIR / "uploads"
TEMPLATE_FILE = BASE_DIR / "templates.json"
AUDIT_FILE = BASE_DIR / "audit.log"

for folder in [BASE_DIR, UPLOAD_DIR]:
    folder.mkdir(parents=True, exist_ok=True)


def save_upload(filename: str, content: bytes) -> tuple[str, Path]:
    dataset_id = str(uuid4())
    target = UPLOAD_DIR / f"{dataset_id}__{filename}"
    target.write_bytes(content)
    return dataset_id, target


def save_template(payload: dict) -> None:
    existing = []
    if TEMPLATE_FILE.exists():
        existing = json.loads(TEMPLATE_FILE.read_text())
    existing.append(payload)
    TEMPLATE_FILE.write_text(json.dumps(existing, indent=2))


def load_templates() -> list[dict]:
    if not TEMPLATE_FILE.exists():
        return []
    return json.loads(TEMPLATE_FILE.read_text())


def append_audit(event: dict) -> None:
    with AUDIT_FILE.open("a", encoding="utf-8") as f:
        f.write(json.dumps(event) + "\n")


def read_audit(limit: int = 200) -> list[dict]:
    if not AUDIT_FILE.exists():
        return []
    lines = AUDIT_FILE.read_text(encoding="utf-8").splitlines()[-limit:]
    return [json.loads(line) for line in lines]
