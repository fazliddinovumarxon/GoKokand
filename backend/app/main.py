import hmac

from fastapi import FastAPI, Depends, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import func
from sqlalchemy.orm import Session

from .config import settings
from .database import Base, engine, get_db
from .models import Place, Traveler, Review
from .security import get_authenticated_user, require_admin
from .schemas import ProfileCreate, ReviewCreate, PlaceCreate
from .telegram import handle_update

Base.metadata.create_all(bind=engine)

app = FastAPI(title="GoKokand API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[v.strip() for v in settings.cors_origins.split(",")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def seed_places(db: Session):
    if db.query(Place).count():
        return
    db.add_all([
        Place(name_uz="Bozor", name_ru="Базар", name_en="Bazaar", category="culture", duration_minutes=90,
              description_uz="Mahalliy taomlar, hunarmandchilik va bozor hayoti.",
              description_ru="Местная кухня, ремесла и атмосфера рынка.",
              description_en="Local food, crafts and lively market atmosphere."),
        Place(name_uz="Norbut-biya madrasasi", name_ru="Медресе Норбут-бия", name_en="Norbut-biya Madrasa",
              category="history", duration_minutes=60,
              description_uz="Qadimiy me'morchilik va tarixiy muhit.",
              description_ru="Древняя архитектура и историческая атмосфера.",
              description_en="Historic architecture and cultural atmosphere."),
        Place(name_uz="Jami majmui", name_ru="Комплекс Жами", name_en="Jami Mosque Complex",
              category="religion", duration_minutes=75,
              description_uz="Qoraqalpoq uslubidagi yirik islomiy majmua.",
              description_ru="Крупный исламский комплекс в местном стиле.",
              description_en="A major Islamic complex with distinctive local style."),
        Place(name_uz="Xonzoda maqbarasi", name_ru="Мавзолей Хонзаде", name_en="Khonzoda Mausoleum",
              category="history", duration_minutes=45,
              description_uz="Yodgorliklar va an'anaviy naqshlar bilan tanishing.",
              description_ru="Познакомьтесь с памятником и традиционной росписью.",
              description_en="Explore the monument and traditional decoration."),
    ])
    db.commit()


@app.on_event("startup")
def startup():
    db = next(get_db())
    seed_places(db)
    db.close()


def get_or_create_traveler(db: Session, user: dict) -> Traveler:
    telegram_id = str(user["id"])
    traveler = db.query(Traveler).filter(Traveler.telegram_id == telegram_id).first()
    if not traveler:
        traveler = Traveler(
            telegram_id=telegram_id,
            name=f"{user.get('first_name', '')} {user.get('last_name', '')}".strip(),
        )
        db.add(traveler)
        db.flush()
    return traveler


@app.post("/api/profile")
def save_profile(payload: ProfileCreate, user: dict = Depends(get_authenticated_user), db: Session = Depends(get_db)):
    traveler = get_or_create_traveler(db, user)
    traveler.language = payload.language
    traveler.country = payload.country
    traveler.visit_date = payload.visit_date
    traveler.travelers_count = payload.travelers_count
    db.commit()
    db.refresh(traveler)
    return {"ok": True}


@app.get("/api/places")
def list_places(lang: str = "uz", user: dict = Depends(get_authenticated_user), db: Session = Depends(get_db)):
    if lang not in {"uz", "ru", "en"}:
        lang = "uz"
    traveler = get_or_create_traveler(db, user)
    db.commit()
    places = db.query(Place).filter(Place.is_active == True).all()
    return [
        {
            "id": p.id,
            "name": getattr(p, f"name_{lang}"),
            "description": getattr(p, f"description_{lang}"),
            "category": p.category,
            "duration_minutes": p.duration_minutes,
        }
        for p in places
    ]


@app.post("/api/reviews")
def create_review(payload: ReviewCreate, user: dict = Depends(get_authenticated_user), db: Session = Depends(get_db)):
    traveler = get_or_create_traveler(db, user)
    place = db.query(Place).filter(Place.id == payload.place_id, Place.is_active == True).first()
    if not place:
        raise HTTPException(status_code=404, detail="Place not found")

    review = db.query(Review).filter(
        Review.place_id == place.id,
        Review.traveler_id == traveler.id,
    ).first()
    if review:
        review.is_recommended = payload.is_recommended
        review.comment = payload.comment.strip()[:1000]
    else:
        review = Review(
            place_id=place.id,
            traveler_id=traveler.id,
            is_recommended=payload.is_recommended,
            comment=payload.comment.strip()[:1000],
        )
        db.add(review)
    db.commit()
    return {"ok": True}


@app.get("/api/admin/stats")
def admin_stats(user: dict = Depends(get_authenticated_user), db: Session = Depends(get_db)):
    require_admin(user)
    return {
        "travelers": db.query(Traveler).count(),
        "places": db.query(Place).count(),
        "reviews": db.query(Review).count(),
        "by_country": [
            {"country": country or "Unknown", "count": count}
            for country, count in db.query(Traveler.country, func.count(Traveler.id))
            .group_by(Traveler.country).order_by(func.count(Traveler.id).desc()).all()
        ],
        "by_language": [
            {"language": language or "uz", "count": count}
            for language, count in db.query(Traveler.language, func.count(Traveler.id))
            .group_by(Traveler.language).order_by(func.count(Traveler.id).desc()).all()
        ],
    }


@app.post("/api/admin/places")
def create_place(payload: PlaceCreate, user: dict = Depends(get_authenticated_user), db: Session = Depends(get_db)):
    require_admin(user)
    place = Place(**payload.model_dump())
    db.add(place)
    db.commit()
    db.refresh(place)
    return {"id": place.id}


@app.post("/api/telegram/webhook/{secret}")
async def telegram_webhook(secret: str, update: dict):
    if not hmac.compare_digest(secret, settings.bot_webhook_secret):
        raise HTTPException(status_code=404, detail="Not found")
    await handle_update(update)
    return {"ok": True}

