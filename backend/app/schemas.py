from datetime import date
from typing import Literal

from pydantic import BaseModel, Field


class ProfileCreate(BaseModel):
    language: Literal["uz", "ru", "en"]
    country: str = Field(max_length=80)
    visit_date: date
    travelers_count: int = Field(ge=1, le=50)


class ReviewCreate(BaseModel):
    place_id: int = Field(gt=0)
    is_recommended: bool
    comment: str = Field(default="", max_length=1000)


class PlaceCreate(BaseModel):
    name_uz: str = Field(min_length=1, max_length=120)
    name_ru: str = Field(min_length=1, max_length=120)
    name_en: str = Field(min_length=1, max_length=120)
    description_uz: str = ""
    description_ru: str = ""
    description_en: str = ""
    category: str = Field(min_length=1, max_length=50)
    duration_minutes: int = Field(gt=0, le=1440)
