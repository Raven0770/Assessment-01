from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field, EmailStr
import uuid
from app.models.models import Users

class RegisterRequest(BaseModel):
    email: EmailStr 
    password: str = Field(min_length=8, max_length=128)
    full_name: str | None = Field(default=None, min_length=3, max_length=30)
    

class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=4, max_length=100)


class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: uuid.UUID
    full_name: str
    email: EmailStr

class RegisterResponse(UserResponse):
    created_at: datetime

class LoginResponse(UserResponse):
    pass


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    full_name: str
    email: EmailStr


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut