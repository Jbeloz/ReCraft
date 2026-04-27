from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="ReCraft API", version="0.1.0")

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

BLUEPRINTS = [
    {
        "id": 1,
        "title": "Geometric Wall Shelf",
        "materials": "Cardboard, Tape, Paint",
        "description": "Turn old cardboard into a geometric shelf for lightweight decor pieces.",
        "image": "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80",
        "headerBg": "#cfe7d8",
        "category": "Home Decor",
        "difficulty": "Easy",
        "time": "2 hrs",
        "builds": 42,
        "materialItems": ["Corrugated cardboard", "Strong tape", "Acrylic paint", "Ruler"],
        "steps": [
            {
                "title": "Measure and cut panels",
                "description": "Cut equal cardboard pieces for vertical dividers and shelf bases.",
                "image": "https://images.unsplash.com/photo-1582582494700-1f77f3f2f31c?auto=format&fit=crop&w=1200&q=80",
            },
            {
                "title": "Build frame modules",
                "description": "Tape each module and reinforce corners with extra folded strips.",
                "image": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
            },
            {
                "title": "Join and paint",
                "description": "Assemble modules into one structure and paint two coats.",
                "image": "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
            },
        ],
        "tips": ["Double-layer base shelves for strength", "Seal with clear coat for durability"],
    },
    {
        "id": 2,
        "title": "Vertical Herb Garden",
        "materials": "Plastic Bottles, Soil",
        "description": "Reuse bottles to create a compact wall garden for herbs and greens.",
        "image": "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=80",
        "headerBg": "#d8eee3",
        "category": "Gardening",
        "difficulty": "Medium",
        "time": "4 hrs",
        "builds": 89,
        "materialItems": ["Plastic bottles", "Potting soil", "Seeds", "Twine"],
        "steps": [
            {
                "title": "Prepare bottle planters",
                "description": "Clean bottles, cut windows, and punch drainage holes.",
                "image": "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80",
            },
            {
                "title": "Mount rows",
                "description": "Thread twine through each planter and hang in vertical rows.",
                "image": "https://images.unsplash.com/photo-1492496913980-501348b61469?auto=format&fit=crop&w=1200&q=80",
            },
            {
                "title": "Fill and plant",
                "description": "Add soil, seeds, and water from top to let moisture flow down.",
                "image": "https://images.unsplash.com/photo-1463123081488-789f998ac9c4?auto=format&fit=crop&w=1200&q=80",
            },
        ],
        "tips": ["Place in direct morning light", "Use mint in separate container"],
    },
]

GALLERY_POSTS = [
    {
        "id": 201,
        "user": "Maya R.",
        "avatar": "MR",
        "avatarBg": "#d8f3dc",
        "blueprint": "Geometric Wall Shelf",
        "category": "Home Decor",
        "afterImg": "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1200&q=80",
        "caption": "Built this shelf from shipping boxes and matte paint. Super light and sturdy.",
        "likes": 84,
        "ecoPoints": 120,
        "verified": True,
        "note": "Weekend build using zero new materials.",
        "galleryImages": [
            "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
        ],
    },
    {
        "id": 202,
        "user": "Carlos T.",
        "avatar": "CT",
        "avatarBg": "#dbeafe",
        "blueprint": "Vertical Herb Garden",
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
            "https://images.unsplash.com/photo-1492496913980-501348b61469?auto=format&fit=crop&w=1200&q=80",
        ],
    },
]


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.get("/api/v1/featured-blueprints")
def featured_blueprints():
    return BLUEPRINTS[:3]


@app.get("/api/v1/blueprints")
def list_blueprints():
    return BLUEPRINTS


@app.get("/api/v1/blueprints/{blueprint_id}")
def get_blueprint(blueprint_id: int):
    blueprint = next((b for b in BLUEPRINTS if b["id"] == blueprint_id), None)
    if not blueprint:
        raise HTTPException(status_code=404, detail="Blueprint not found")
    return blueprint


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
        }
        for post in GALLERY_POSTS[:4]
    ]
