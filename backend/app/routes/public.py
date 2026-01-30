from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.core.database import get_database
from app.models.project import Project
from app.models.skills import Skill
from app.models.experience import Experience
from app.models.achievements import Achievement
from app.models.messages import Message, MessageCreate
from motor.motor_asyncio import AsyncIOMotorDatabase

router = APIRouter()

@router.get("/projects", response_model=List[Project])
async def get_projects(db: AsyncIOMotorDatabase = Depends(get_database)):
    projects = await db.projects.find({"is_featured": True}).sort("order", 1).to_list(length=100)
    # Also get non-featured if needed, or separate endpoint. For now, let's return all.
    # Actually, let's just return all projects, sorted by order or date.
    projects = await db.projects.find().sort("order", 1).to_list(length=100)
    return projects

@router.get("/skills", response_model=List[Skill])
async def get_skills(db: AsyncIOMotorDatabase = Depends(get_database)):
    skills = await db.skills.find().to_list(length=100)
    return skills

@router.get("/experience", response_model=List[Experience])
async def get_experience(db: AsyncIOMotorDatabase = Depends(get_database)):
    experience = await db.experience.find().sort("start_date", -1).to_list(length=100)
    return experience

@router.get("/achievements", response_model=List[Achievement])
async def get_achievements(db: AsyncIOMotorDatabase = Depends(get_database)):
    achievements = await db.achievements.find().sort("date", -1).to_list(length=100)
    return achievements

@router.post("/contact", response_model=Message)
async def send_message(
    message: MessageCreate,
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    new_message = await db.messages.insert_one(message.model_dump())
    created_message = await db.messages.find_one({"_id": new_message.inserted_id})
    # TODO: Trigger email notification here
    return created_message
