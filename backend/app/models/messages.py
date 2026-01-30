from pydantic import BaseModel, Field, EmailStr
from typing import Optional
from datetime import datetime
from app.models.common import PyObjectId

class MessageBase(BaseModel):
    name: str
    email: EmailStr
    message: str

class MessageCreate(MessageBase):
    pass

class Message(MessageBase):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    is_read: bool = False
