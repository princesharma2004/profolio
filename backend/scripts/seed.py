import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext
from dotenv import load_dotenv

# Load env
load_dotenv()

MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
DATABASE_NAME = os.getenv("DATABASE_NAME", "profolio")

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

async def seed_data():
    print("Seeding data...")
    client = AsyncIOMotorClient(MONGODB_URL)
    db = client[DATABASE_NAME]

    # Create Admin User
    admin_username = "admin"
    admin_password = "adminpassword123" # CHANGE THIS IN PROD
    admin_email = "admin@example.com"
    
    existing_user = await db.users.find_one({"username": admin_username})
    if not existing_user:
        hashed_password = pwd_context.hash(admin_password)
        await db.users.insert_one({
            "username": admin_username,
            "email": admin_email,
            "hashed_password": hashed_password,
            "full_name": "System Admin"
        })
        print(f"Admin user created: {admin_username} / {admin_password}")
    else:
        print("Admin user already exists.")

    # Seed Sample Skills
    if await db.skills.count_documents({}) == 0:
        skills = [
            {"name": "Python", "category": "Languages", "proficiency": 95, "is_featured": True},
            {"name": "React", "category": "Frontend", "proficiency": 90, "is_featured": True},
            {"name": "FastAPI", "category": "Backend", "proficiency": 95, "is_featured": True},
            {"name": "Docker", "category": "DevOps", "proficiency": 85, "is_featured": True},
        ]
        await db.skills.insert_many(skills)
        print("Sample skills seeded.")

    print("Seeding complete.")
    client.close()

if __name__ == "__main__":
    loop = asyncio.get_event_loop()
    loop.run_until_complete(seed_data())
