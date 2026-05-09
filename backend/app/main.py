import json
import os
from pathlib import Path

from fastapi import FastAPI, File, HTTPException, Query, UploadFile
from fastapi.middleware.cors import CORSMiddleware

try:
    from supabase import create_client
except ImportError:  # Supabase is optional for local fallback mode.
    create_client = None


app = FastAPI(title="ReCraft API", version="0.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

PROJECT_ROOT = Path(__file__).resolve().parents[2]
SEED_PATH = PROJECT_ROOT / "backend" / "data" / "blueprints.seed.json"

DIFFICULTY_RANK = {"Easy": 1, "Medium": 2, "Hard": 3}
MATERIAL_KEYWORDS = {
    "cardboard": "Cardboard",
    "box": "Cardboard",
    "paper": "Paper",
    "magazine": "Magazine Paper",
    "newspaper": "Newspaper",
    "glass": "Glass Jar",
    "jar": "Glass Jar",
    "bottle": "Plastic Bottle",
    "plastic": "Plastic Bottle",
    "denim": "Old Denim",
    "jeans": "Old Denim",
    "tin": "Tin Can",
    "can": "Tin Can",
    "cork": "Wine Cork",
    "wood": "Scrap Wood",
    "fabric": "Fabric Scrap",
    "shirt": "Old T-Shirt",
}


def load_seed_blueprints():
    with SEED_PATH.open("r", encoding="utf-8") as seed_file:
        return json.load(seed_file)


def get_supabase_client():
    if create_client is None:
        return None

    url = os.getenv("SUPABASE_URL") or os.getenv("REACT_APP_SUPABASE_URL")
    key = (
        os.getenv("SUPABASE_SERVICE_ROLE_KEY")
        or os.getenv("SUPABASE_ANON_KEY")
        or os.getenv("REACT_APP_SUPABASE_ANON_KEY")
    )

    if not url or not key:
        return None

    return create_client(url, key)


def list_blueprints_from_supabase():
    client = get_supabase_client()
    if client is None:
        return None

    try:
        result = client.table("blueprints").select("*").execute()
        return result.data or None
    except Exception:
        return None


def normalize_list(value):
    if value is None:
        return []
    if isinstance(value, list):
        return [str(item).strip() for item in value if str(item).strip()]
    if isinstance(value, str):
        return [item.strip() for item in value.split(",") if item.strip()]
    return []


def normalize_blueprint(row):
    materials = normalize_list(row.get("materials"))
    tools = normalize_list(row.get("tools"))
    tags = normalize_list(row.get("tags"))
    steps = row.get("steps") or []
    tips = row.get("tips") or row.get("safety_notes") or row.get("safetyNotes") or []
    estimated_minutes = row.get("estimated_time_minutes") or row.get("estimatedTimeMinutes") or 60
    source_name = row.get("source_name") or row.get("sourceName") or "ReCraft"
    source_url = row.get("source_url") or row.get("sourceUrl") or ""
    thumbnail_url = row.get("thumbnail_url") or row.get("thumbnailUrl") or row.get("image") or ""
    safety_notes = normalize_list(row.get("safety_notes") or row.get("safetyNotes"))
    instructions_mode = row.get("instructions_mode") or row.get("instructionsMode") or "external_link"

    return {
        "id": int(row.get("id")),
        "title": row.get("title", "Untitled blueprint"),
        "summary": row.get("summary") or row.get("description") or "",
        "description": row.get("summary") or row.get("description") or "",
        "category": row.get("category") or "General",
        "difficulty": row.get("difficulty") or "Easy",
        "materials": materials,
        "materialItems": materials,
        "tools": tools,
        "tags": tags,
        "estimatedTimeMinutes": int(estimated_minutes),
        "estimated_time_minutes": int(estimated_minutes),
        "time": f"{int(estimated_minutes)} min",
        "safetyNotes": safety_notes,
        "safety_notes": safety_notes,
        "sourceName": source_name,
        "source_name": source_name,
        "sourceUrl": source_url,
        "source_url": source_url,
        "sourceLicense": row.get("source_license") or row.get("sourceLicense") or "",
        "source_license": row.get("source_license") or row.get("sourceLicense") or "",
        "thumbnailUrl": thumbnail_url,
        "thumbnail_url": thumbnail_url,
        "image": thumbnail_url,
        "instructionsMode": instructions_mode,
        "instructions_mode": instructions_mode,
        "steps": steps if instructions_mode == "native" else [],
        "tips": tips,
        "builds": int(row.get("builds") or 0),
        "headerBg": row.get("header_bg") or row.get("headerBg") or "#ede3bd",
        "curationStatus": row.get("curation_status") or row.get("curationStatus") or "approved",
        "curation_status": row.get("curation_status") or row.get("curationStatus") or "approved",
        "licenseType": row.get("license_type") or row.get("licenseType") or "unknown",
        "license_type": row.get("license_type") or row.get("licenseType") or "unknown",
        "thumbnailLicense": row.get("thumbnail_license") or row.get("thumbnailLicense") or None,
        "thumbnail_license": row.get("thumbnail_license") or row.get("thumbnailLicense") or None,
    }


def get_blueprint_source():
    rows = list_blueprints_from_supabase()
    if rows is None:
        rows = load_seed_blueprints()
    return [normalize_blueprint(row) for row in rows]


def split_terms(value):
    return [
        item.strip().lower()
        for chunk in str(value or "").split(",")
        for item in chunk.split()
        if item.strip()
    ]


def searchable_blob(blueprint):
    return " ".join(
        [
            blueprint["title"],
            blueprint["summary"],
            blueprint["category"],
            blueprint["difficulty"],
            blueprint["sourceName"],
            " ".join(blueprint["materials"]),
            " ".join(blueprint["tools"]),
            " ".join(blueprint["tags"]),
        ]
    ).lower()


def match_blueprint(blueprint, q, materials, category, difficulty, source, time_max):
    blob = searchable_blob(blueprint)
    match_reasons = []

    q_terms = split_terms(q)
    material_terms = split_terms(materials)

    if q_terms and not any(term in blob for term in q_terms):
        return None
    if q_terms:
        match_reasons.append(f"Matches search: {', '.join(q_terms[:3])}")

    if material_terms and not any(term in blob for term in material_terms):
        return None
    if material_terms:
        matched = [term for term in material_terms if term in blob]
        match_reasons.append(f"Uses material: {', '.join(matched[:3] or material_terms[:3])}")

    if category and category != "All" and blueprint["category"].lower() != category.lower():
        return None
    if category and category != "All":
        match_reasons.append(f"Category: {blueprint['category']}")

    if difficulty and difficulty != "All" and blueprint["difficulty"].lower() != difficulty.lower():
        return None
    if difficulty and difficulty != "All":
        match_reasons.append(f"Difficulty: {blueprint['difficulty']}")

    if source and source != "All" and blueprint["sourceName"].lower() != source.lower():
        return None
    if source and source != "All":
        match_reasons.append(f"Source: {blueprint['sourceName']}")

    if time_max is not None and blueprint["estimatedTimeMinutes"] > time_max:
        return None
    if time_max is not None:
        match_reasons.append(f"Under {time_max} min")

    if not match_reasons:
        match_reasons.append("Curated for upcycling discovery")

    return {**blueprint, "matchReasons": match_reasons}


def sort_blueprints(blueprints, sort):
    if sort == "quickest":
        return sorted(blueprints, key=lambda item: item["estimatedTimeMinutes"])
    if sort == "difficulty":
        return sorted(blueprints, key=lambda item: DIFFICULTY_RANK.get(item["difficulty"], 9))
    if sort == "source":
        return sorted(blueprints, key=lambda item: (item["sourceName"], item["title"]))
    if sort == "name":
        return sorted(blueprints, key=lambda item: item["title"])

    return sorted(
        blueprints,
        key=lambda item: (
            -len(item.get("matchReasons", [])),
            item["estimatedTimeMinutes"],
            item["title"],
        ),
    )


def fallback_detect_materials(filename, content):
    haystack = filename.lower()
    detected = []

    for keyword, label in MATERIAL_KEYWORDS.items():
        if keyword in haystack and label not in detected:
            detected.append(label)

    if not detected:
        size = len(content)
        if size % 5 == 0:
            detected = ["Cardboard", "Plastic Bottle"]
        elif size % 3 == 0:
            detected = ["Glass Jar", "Tin Can"]
        else:
            detected = ["Cardboard", "Glass Jar"]

    return [
        {"label": label, "confidence": max(0.52, 0.86 - index * 0.11)}
        for index, label in enumerate(detected[:4])
    ]


GALLERY_POSTS = [
    {
        "id": 201,
        "user": "Maya R.",
        "avatar": "MR",
        "avatarBg": "#d8f3dc",
        "blueprint": "Cardboard Wall Shelf",
        "category": "Home Decor",
        "afterImg": "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1200&q=80",
        "caption": "Built a lightweight shelf from shipping boxes and paint.",
        "likes": 84,
        "ecoPoints": 120,
        "verified": True,
        "note": "Weekend build using zero new materials.",
        "galleryImages": [
            "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80",
        ],
    },
    {
        "id": 202,
        "user": "Carlos T.",
        "avatar": "CT",
        "avatarBg": "#dbeafe",
        "blueprint": "Plastic Bottle Herb Garden",
        "category": "Gardening",
        "afterImg": "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=80",
        "caption": "Bottle garden outside my kitchen window. Basil and mint are growing fast.",
        "likes": 212,
        "ecoPoints": 180,
        "verified": False,
        "note": "Cut, mounted, and planted in one afternoon.",
        "galleryImages": [
            "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80",
        ],
    },
]


@app.get("/health")
def health_check():
    return {"status": "ok", "blueprints": len(load_seed_blueprints())}


@app.get("/api/v1/featured-blueprints")
def featured_blueprints():
    return get_blueprint_source()[:6]


@app.get("/api/v1/blueprints")
def list_blueprints(
    q: str | None = Query(default=None),
    materials: str | None = Query(default=None),
    category: str | None = Query(default=None),
    difficulty: str | None = Query(default=None),
    source: str | None = Query(default=None),
    timeMax: int | None = Query(default=None),
    sort: str = Query(default="recommended"),
):
    matched = []
    for blueprint in get_blueprint_source():
        result = match_blueprint(blueprint, q, materials, category, difficulty, source, timeMax)
        if result:
            matched.append(result)
    return sort_blueprints(matched, sort)


@app.get("/api/v1/blueprints/{blueprint_id}")
def get_blueprint(blueprint_id: int):
    blueprint = next((item for item in get_blueprint_source() if item["id"] == blueprint_id), None)
    if not blueprint:
        raise HTTPException(status_code=404, detail="Blueprint not found")
    return {**blueprint, "matchReasons": ["Opened from blueprint catalog"]}


@app.get("/api/v1/gallery-posts")
def list_gallery_posts():
    return GALLERY_POSTS


@app.get("/api/v1/gallery-posts/{post_id}")
def get_gallery_post(post_id: int):
    post = next((p for p in GALLERY_POSTS if p["id"] == post_id), None)
    if not post:
        raise HTTPException(status_code=404, detail="Gallery post not found")
    return post


@app.get("/api/v1/recent-posts")
def recent_posts():
    return [
        {
            "id": post["id"],
            "author": post["user"],
            "project": post["blueprint"],
            "likes": post["likes"],
            "afterImg": post["afterImg"],
        }
        for post in GALLERY_POSTS[:4]
    ]


@app.post("/api/v1/scan")
async def scan_materials(file: UploadFile = File(...)):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Upload an image file to scan.")

    content = await file.read()
    if not content:
        raise HTTPException(status_code=400, detail="Uploaded image is empty.")

    return {
        "materials": fallback_detect_materials(file.filename or "upload", content),
        "source": "fallback",
    }
