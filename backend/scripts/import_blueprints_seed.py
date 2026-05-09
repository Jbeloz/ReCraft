import json
import os
import sys
from pathlib import Path

try:
    from supabase import create_client
except ImportError:
    create_client = None


PROJECT_ROOT = Path(__file__).resolve().parents[2]
SEED_PATH = PROJECT_ROOT / "backend" / "data" / "blueprints.seed.json"

REQUIRED_FIELDS = ["title", "summary", "source_url", "instructions_mode"]

VALID_INSTRUCTIONS_MODES = ["external_link", "native"]
VALID_CURATION_STATUSES = ["approved", "pending_review", "rejected"]


def require_env(name):
    value = os.getenv(name) or os.getenv(f"REACT_APP_{name}")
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
        "curation_status": item.get("curation_status", "approved"),
        "license_type": item.get("license_type", "unknown"),
        "thumbnail_license": item.get("thumbnail_license"),
    }


def validate_entry(entry, index):
    errors = []
    for field in REQUIRED_FIELDS:
        if not entry.get(field):
            errors.append(f"Missing required field: {field}")

    instructions_mode = entry.get("instructions_mode", "")
    if instructions_mode and instructions_mode not in VALID_INSTRUCTIONS_MODES:
        errors.append(f"Invalid instructions_mode: {instructions_mode}")

    curation_status = entry.get("curation_status", "")
    if curation_status and curation_status not in VALID_CURATION_STATUSES:
        errors.append(f"Invalid curation_status: {curation_status}")

    if instructions_mode == "external_link" and entry.get("steps") and len(entry.get("steps", [])) > 0:
        errors.append("external_link entry must not contain steps (source content must not be copied)")

    return errors


def validate_unique_source_urls(entries):
    seen = {}
    duplicates = []
    for entry in entries:
        url = entry.get("source_url")
        if url and url in seen:
            duplicates.append((entry.get("id"), seen[url].get("id"), url))
        elif url:
            seen[url] = entry
    return duplicates


def main():
    print(f"Reading seed data from: {SEED_PATH}")
    if not SEED_PATH.is_file():
        print(f"ERROR: Seed file not found at {SEED_PATH}")
        sys.exit(1)

    with SEED_PATH.open("r", encoding="utf-8") as seed_file:
        entries = json.load(seed_file)

    total = len(entries)
    print(f"\nTotal entries read: {total}")

    dup_errors = validate_unique_source_urls(entries)
    if dup_errors:
        print("\nDUPLICATE source_url errors:")
        for dup_id, orig_id, url in dup_errors:
            print(f"  Entry {dup_id} duplicates source_url of entry {orig_id}: {url}")

    valid_entries = []
    skipped = 0
    validation_errors = []

    for i, entry in enumerate(entries):
        errors = validate_entry(entry, i)
        if errors:
            skipped += 1
            validation_errors.append((entry.get("title", f"entry #{i}"), errors))
        else:
            valid_entries.append(entry)

    print(f"Valid entries: {len(valid_entries)}")
    print(f"Skipped entries: {skipped}")

    if validation_errors:
        print("\nVALIDATION ERRORS:")
        for title, errs in validation_errors:
            print(f"  {title}:")
            for err in errs:
                print(f"    - {err}")

    if not valid_entries:
        print("\nNo valid entries to import. Exiting.")
        sys.exit(1)

    supabase_url = os.getenv("SUPABASE_URL") or os.getenv("REACT_APP_SUPABASE_URL")
    service_key = os.getenv("SUPABASE_SERVICE_ROLE_KEY") or os.getenv("SUPABASE_ANON_KEY")

    if not supabase_url or not service_key:
        print("\nSupabase not configured. Skipping database import.")
        print("Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to enable Supabase import.")
        print(f"Seed data is available locally at: {SEED_PATH}")
        return

    if create_client is None:
        print("\nsupabase-py package not installed. Install with: pip install supabase")
        print(f"Seed data is available locally at: {SEED_PATH}")
        return

    try:
        client = create_client(supabase_url, service_key)
        rows = [to_row(item) for item in valid_entries]

        result = client.table("blueprints").upsert(rows, on_conflict="source_url").execute()

        upserted = len(result.data or rows)
        print(f"\nSupabase import summary:")
        print(f"  Rows upserted: {upserted}")
        print(f"  Source file: {SEED_PATH}")

        if dup_errors:
            print(f"  Warning: {len(dup_errors)} duplicate source_url(s) found. Only the last entry per URL was upserted.")

    except Exception as exc:
        print(f"\nSupabase import failed: {exc}")
        print(f"Seed data is available locally at: {SEED_PATH}")
        sys.exit(1)


if __name__ == "__main__":
    main()
