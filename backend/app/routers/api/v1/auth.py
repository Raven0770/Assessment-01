from fastapi import APIRouter, Depends, Request, Response, status
from app.core.config import settings

from app.services.auth_service import AuthService
from app.schemas.auth import UserResponse, RegisterRequest

from app.routers.api.v1.dependency import get_auth_service


router = APIRouter(prefix="/auth", tags=["auth"])

@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED
)
def register(
    payload: RegisterRequest,
    auth_service: AuthService = Depends(get_auth_service)
):
    return auth_service.register_user(
        full_name=payload.full_name,
        email=payload.email,
        password= payload.hashed_password
    )



