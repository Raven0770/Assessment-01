from sqlalchemy.orm import Session
from fastapi import Depends, Request, HTTPException, status
from app.repositories.user_repository import UserRepository
from app.db.session import get_session
from app.services.auth_service import AuthService
from app.models.models import Users
from app.core.config import settings
from app.core.security import decode_access_token
import jwt

def get_user_repository(db: Session = Depends(get_session)) -> UserRepository:
    return UserRepository(db)

def get_auth_service(
    user_repository: UserRepository = Depends(get_user_repository),
) -> AuthService:
    return AuthService(user_repository)

def get_current_user(
    request: Request,
    user_repository: UserRepository = Depends(get_user_repository),
) -> Users:
    token = request.cookies.get(settings.cookie_name)
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated1",
        )

    try:
        subject = decode_access_token(token)
        user_id = str(subject)
    except (jwt.InvalidTokenError, ValueError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated2",
        ) from None

    user = user_repository.get_by_id(user_id)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated3",
        )

    return user