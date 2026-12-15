from pydantic import BaseModel, Field, EmailStr, ConfigDict
from datetime import datetime
import uuid

class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: uuid.UUID
    full_name: str
    email: EmailStr
    created_at: datetime


    