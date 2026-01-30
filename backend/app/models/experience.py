from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import date
from app.models.common import PyObjectId

class ExperienceBase(BaseModel):
    company: str
    role: str
    start_date: date
    end_date: Optional[date] = None
    is_current: bool = False
    description: List[str] = [] # Bullet points
    location: Optional[str] = None
    company_url: Optional[str] = None

class ExperienceCreate(ExperienceBase):
    pass

class Experience(ExperienceBase):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
