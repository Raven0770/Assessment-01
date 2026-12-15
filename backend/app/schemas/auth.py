from pydantic import BaseModel, Field, EmailStr
from app.schemas.user import UserResponse

class RegisterRequest(BaseModel):
    email: EmailStr 
    hashed_password: str = Field(min_length=8, max_length=128)
    full_name: str | None = Field(default=None, min_length=3, max_length=30)
    

class LoginRequest(BaseModel):
    email: EmailStr
    hashed_passowrd: str = Field(min_length=8, max_length=100)

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


