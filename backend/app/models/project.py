from pydantic import BaseModel, Field, HttpUrl
from typing import List, Optional
from app.models.common import PyObjectId

class ProjectBase(BaseModel):
    title: str
    slug: str
    description: str
    problem: Optional[str] = None
    solution: Optional[str] = None
    tech_stack: List[str] = []
    github_url: Optional[HttpUrl] = None
    live_url: Optional[HttpUrl] = None
    image_url: Optional[str] = None
    is_featured: bool = False
    order: int = 0

class ProjectCreate(ProjectBase):
    pass

class ProjectUpdate(ProjectBase):
    title: Optional[str] = None
    slug: Optional[str] = None
    description: Optional[str] = None
    
class Project(ProjectBase):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
