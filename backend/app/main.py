from fastapi import FastAPI

app = FastAPI(title="ReCraft API", version="0.1.0")


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.get("/api/v1/featured-blueprints")
def featured_blueprints():
    return [
        {"id": 1, "title": "Geometric Wall Shelf"},
        {"id": 2, "title": "Vertical Herb Garden"},
        {"id": 3, "title": "Patchwork Tote Bag"},
    ]
