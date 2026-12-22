from fastapi import APIRouter, Depends, Request, Response, status
from app.core.config import settings
from app.core.security import (
    create_access_token,
    revoke_tokens
)

from app.services.auth_service import AuthService
from app.schemas.auth import UserResponse, RegisterRequest, LoginRequest, RegisterResponse, LoginResponse, Token

from app.routers.dependency import get_auth_service, get_current_user
from app.models.models import Users


router = APIRouter(prefix="/api/v1/auth", tags=["auth"])

@router.post(
    "/register",
    response_model=RegisterResponse,
    status_code=status.HTTP_201_CREATED
)
def register(
    payload: RegisterRequest,
    auth_service: AuthService = Depends(get_auth_service)
):
    return auth_service.register_user(
        full_name=payload.full_name,
        email=payload.email,
        password= payload.password
    )


@router.post(
    "/login",
    response_model=Token,
)
def login(
    payload: LoginRequest,
    auth_service: AuthService = Depends(get_auth_service)
):
    user = auth_service.authenticate_user(email=payload.email, password=payload.password)
    token = create_access_token(subject=str(user.id))
    return {
        "access_token": token, 
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email
        }        
    }


@router.get(
    "/me",
    response_model=UserResponse,
)
def read_user_me(current_user: Users = Depends(get_current_user)) -> Users:
    return current_user


