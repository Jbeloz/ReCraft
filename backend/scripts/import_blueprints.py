import json
import os
from pathlib import Path

from supabase import create_client


PROJECT_ROOT = Path(__file__).resolve().parents[2]
SEED_PATH = PROJECT_ROOT / "public" / "data" / "blueprints.seed.json"


def require_env(name):
    value = os.getenv(name)
    if not value:
        raise RuntimeError(f"Missing required environment variable: {name}")
    return value


def to_row(item):
    materials = item.get("materials") or []
    return {
        "id": item["id"],
        "title": item["title"],
        "materials": ", ".join(materials),
        "description": item.get("summary", ""),
        "image": item.get("thumbnail_url", ""),
        "header_bg": "#ede3bd",
        "category": item.get("category", "General"),
        "difficulty": item.get("difficulty", "Easy"),
        "time": f"{item.get('estimated_time_minutes', 60)} min",
        "builds": 0,
        "tools": item.get("tools", []),
        "tags": item.get("tags", []),
        "estimated_time_minutes": item.get("estimated_time_minutes", 60),
        "safety_notes": item.get("safety_notes", []),
        "source_name": item.get("source_name", "ReCraft"),
        "source_url": item.get("source_url"),
        "source_license": item.get("source_license", ""),
        "thumbnail_url": item.get("thumbnail_url", ""),
        "summary": item.get("summary", ""),
        "instructions_mode": item.get("instructions_mode", "external_link"),
        "material_items": materials,
        "steps": item.get("steps", []),
        "tips": item.get("safety_notes", []),
    }


def main():
    supabase_url = require_env("SUPABASE_URL")
    service_key = require_env("SUPABASE_SERVICE_ROLE_KEY")
    client = create_client(supabase_url, service_key)

    with SEED_PATH.open("r", encoding="utf-8") as seed_file:
        rows = [to_row(item) for item in json.load(seed_file)]

    # source_url has a unique index in schema.sql, so this can be run repeatedly.
    result = client.table("blueprints").upsert(rows, on_conflict="source_url").execute()
    print(f"Imported {len(result.data or rows)} blueprint rows from {SEED_PATH}")


if __name__ == "__main__":
    main()
