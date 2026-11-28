from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List

app = FastAPI(title="OsonTop.com Backend API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

users_db = []
listings_db = []

class AuthRegister(BaseModel):
    name: str
    phone: str
    password: str

class AuthLogin(BaseModel):
    phone: str
    password: str

class AdCreate(BaseModel):
    title: str
    price: int
    category_id: Optional[int] = None
    subcategory: Optional[str] = "Umumiy"
    region: str
    phone: str
    images: List[str]
    description: Optional[str] = ""

@app.post("/api/signup")
def signup(payload: AuthRegister):
    if any(u["phone"] == payload.phone for u in users_db):
        raise HTTPException(status_code=400, detail="Bu telefon raqam allaqachon ro'yxatdan o'tgan")
    user = {"id": len(users_db) + 1, "name": payload.name, "phone": payload.phone, "password": payload.password}
    users_db.append(user)
    return {"id": user["id"], "name": user["name"], "phone": user["phone"]}

@app.post("/api/signin")
def signin(payload: AuthLogin):
    for u in users_db:
        if u["phone"] == payload.phone and u["password"] == payload.password:
            return {"id": u["id"], "name": u["name"], "phone": u["phone"]}
    raise HTTPException(status_code=401, detail="Ma'lumotlar noto'g'ri")

@app.get("/api/ads")
def list_ads(q: Optional[str] = None, region: Optional[str] = None):
    items = listings_db
    if q:
        items = [x for x in items if q.lower() in x["title"].lower()]
    if region and region != "all":
        items = [x for x in items if x["region"] == region]
    return items

@app.post("/api/ads")
def create_ad(ad: AdCreate):
    new_ad = ad.dict()
    new_ad["id"] = len(listings_db) + 1
    listings_db.insert(0, new_ad)
    return new_ad
