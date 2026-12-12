from datetime import datetime

from sqlalchemy import Boolean, Column, Date, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from .database import Base


class Place(Base):
    __tablename__ = "places"

    id = Column(Integer, primary_key=True)
    name_uz = Column(String, nullable=False)
    name_ru = Column(String, nullable=False)
    name_en = Column(String, nullable=False)
    description_uz = Column(Text, default="")
    description_ru = Column(Text, default="")
    description_en = Column(Text, default="")
    category = Column(String, nullable=False)
    duration_minutes = Column(Integer, nullable=False, default=60)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    reviews = relationship("Review", back_populates="place")


class Traveler(Base):
    __tablename__ = "travelers"

    id = Column(Integer, primary_key=True)
    telegram_id = Column(String, unique=True, nullable=False, index=True)
    name = Column(String, default="")
    language = Column(String, default="uz")
    country = Column(String, default="")
    visit_date = Column(Date, nullable=True)
    travelers_count = Column(Integer, default=1)
    created_at = Column(DateTime, default=datetime.utcnow)

    reviews = relationship("Review", back_populates="traveler")


class Review(Base):
    __tablename__ = "reviews"

    id = Column(Integer, primary_key=True)
    place_id = Column(Integer, ForeignKey("places.id"), nullable=False)
    traveler_id = Column(Integer, ForeignKey("travelers.id"), nullable=False)
    is_recommended = Column(Boolean, nullable=False)
    comment = Column(Text, default="")
    created_at = Column(DateTime, default=datetime.utcnow)

    place = relationship("Place", back_populates="reviews")
    traveler = relationship("Traveler", back_populates="reviews")

