from pydantic import BaseModel, Field, HttpUrl
from typing import Optional
from datetime import date
from app.models.common import PyObjectId

class AchievementBase(BaseModel):
    title: str
    issuer: str
    date: date
    url: Optional[HttpUrl] = None
    description: Optional[str] = None
    image_url: Optional[str] = None

class AchievementCreate(AchievementBase):
    pass

class Achievement(AchievementBase):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
