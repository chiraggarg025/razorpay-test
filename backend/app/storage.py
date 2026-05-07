from __future__ import annotations
import json
from pathlib import Path
from typing import Any

DATA_FILE = Path(__file__).resolve().parents[1] / "data.json"
DEFAULT_DATA = {"sites": [], "pages": [], "next_site_id": 1, "next_page_id": 1}


def ensure_data_store() -> None:
    if not DATA_FILE.exists():
        save_data(DEFAULT_DATA.copy())


def load_data() -> dict[str, Any]:
    if not DATA_FILE.exists():
        ensure_data_store()
    with DATA_FILE.open("r", encoding="utf-8") as handle:
        return json.load(handle)


def save_data(data: dict[str, Any]) -> None:
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
    with DATA_FILE.open("w", encoding="utf-8") as handle:
        json.dump(data, handle, indent=2)
