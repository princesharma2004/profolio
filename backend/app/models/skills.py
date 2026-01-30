from pydantic import BaseModel, Field
from typing import Optional
from app.models.common import PyObjectId

class SkillBase(BaseModel):
    name: str
    category: str  # e.g., "Languages", "Frameworks", "Tools"
    proficiency: Optional[int] = None # 0-100, optional
    icon_url: Optional[str] = None
    is_featured: bool = False

class SkillCreate(SkillBase):
    pass

class Skill(SkillBase):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
