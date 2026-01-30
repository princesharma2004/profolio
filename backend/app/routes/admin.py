from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from app.core.database import get_database
from app.routes.deps import get_current_admin_user
from app.models.project import Project, ProjectCreate, ProjectUpdate
from app.models.skills import Skill, SkillCreate
from app.models.experience import Experience, ExperienceCreate
from app.models.achievements import Achievement, AchievementCreate
from motor.motor_asyncio import AsyncIOMotorDatabase
from bson import ObjectId

router = APIRouter()

# --- PROJECTS ---
@router.post("/projects", response_model=Project)
async def create_project(
    project: ProjectCreate,
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user = Depends(get_current_admin_user)
):
    new_project = await db.projects.insert_one(project.model_dump())
    created_project = await db.projects.find_one({"_id": new_project.inserted_id})
    return created_project

@router.put("/projects/{id}", response_model=Project)
async def update_project(
    id: str,
    project: ProjectUpdate,
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user = Depends(get_current_admin_user)
):
    update_result = await db.projects.update_one(
        {"_id": ObjectId(id)}, {"$set": project.model_dump(exclude_unset=True)}
    )
    if update_result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    
    updated_project = await db.projects.find_one({"_id": ObjectId(id)})
    return updated_project

@router.delete("/projects/{id}")
async def delete_project(
    id: str,
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user = Depends(get_current_admin_user)
):
    delete_result = await db.projects.delete_one({"_id": ObjectId(id)})
    if delete_result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    return {"message": "Project deleted successfully"}

# --- SKILLS ---
@router.post("/skills", response_model=Skill)
async def create_skill(
    skill: SkillCreate,
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user = Depends(get_current_admin_user)
):
    new_skill = await db.skills.insert_one(skill.model_dump())
    return await db.skills.find_one({"_id": new_skill.inserted_id})

@router.delete("/skills/{id}")
async def delete_skill(
    id: str,
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user = Depends(get_current_admin_user)
):
    result = await db.skills.delete_one({"_id": ObjectId(id)})
    if result.deleted_count == 0:
         raise HTTPException(status_code=404, detail="Skill not found")
    return {"message": "Skill deleted"}

# --- EXPERIENCE ---
@router.post("/experience", response_model=Experience)
async def create_experience(
    experience: ExperienceCreate,
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user = Depends(get_current_admin_user)
):
    new_exp = await db.experience.insert_one(experience.model_dump())
    return await db.experience.find_one({"_id": new_exp.inserted_id})

@router.delete("/experience/{id}")
async def delete_experience(
    id: str,
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user = Depends(get_current_admin_user)
):
    result = await db.experience.delete_one({"_id": ObjectId(id)})
    if result.deleted_count == 0:
         raise HTTPException(status_code=404, detail="Experience entry not found")
    return {"message": "Experience entry deleted"}

# --- ACHIEVEMENTS ---
@router.post("/achievements", response_model=Achievement)
async def create_achievement(
    achievement: AchievementCreate,
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user = Depends(get_current_admin_user)
):
    new_ach = await db.achievements.insert_one(achievement.model_dump())
    return await db.achievements.find_one({"_id": new_ach.inserted_id})

@router.delete("/achievements/{id}")
async def delete_achievement(
    id: str,
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user = Depends(get_current_admin_user)
):
    result = await db.achievements.delete_one({"_id": ObjectId(id)})
    if result.deleted_count == 0:
         raise HTTPException(status_code=404, detail="Achievement not found")
    return {"message": "Achievement deleted"}
