from fastapi import APIRouter, Depends, Request, Response, status
from app.core.config import settings
from app.core.security import (
    create_access_token,
    revoke_tokens
)

from app.services.auth_service import AuthService
from app.schemas.auth import UserResponse, RegisterRequest, LoginRequest, RegisterResponse, LoginResponse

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
    response_model=LoginResponse,
)
def login(
    payload: LoginRequest,
    response: Response,
    auth_service: AuthService = Depends(get_auth_service)
):
    user = auth_service.authenticate_user(email=payload.email, password=payload.password)
    token = create_access_token(subject=str(user.id))
    response.set_cookie(
        key=settings.cookie_name,
        value=token,
        httponly=True,
        samesite=settings.cookie_samesite,
        secure=settings.cookie_secure,
        max_age= settings.jwt_token_expire_minutes*60,
        path="/"
    )
    return user


@router.get(
    "/me",
    response_model=UserResponse,
)
def read_user_me(current_user: Users = Depends(get_current_user)) -> Users:
    return current_user


@router.post("/logout")
def logout(request:Request, response:Response):
    token = request.cookies.get(settings.cookie_name)
    if token:
        revoke_tokens(token)
    response.delete_cookie(
        key=settings.cookie_name,
        path="/",
        httponly=True,
        samesite=settings.cookie_samesite,
        secure=settings.cookie_secure,
    )
    return {"message": "Logged Out"}